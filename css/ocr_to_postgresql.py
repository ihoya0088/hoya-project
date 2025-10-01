import cv2
import pytesseract
import psycopg2
import pyautogui
import numpy as np
from PIL import Image

# OCR 함수 정의
def ocr_image(image):
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    text = pytesseract.image_to_string(gray)
    return text

def connect_to_db():
    conn = psycopg2.connect(
        host="127.0.0.1",
        port="5432",
        dbname="postgres",
        user="postgres",
        password="user1"
    )
    return conn

def insert_data(conn, data):
    cur = conn.cursor()
    query = "INSERT INTO public.ocr_data (ocr_data_col) VALUES (%s);"
    cur.execute(query, (data,))
    cur.close()  # 커서 닫기
    conn.commit()

def ocr_screen():
    # 전체 화면 캡쳐
    screenshot = pyautogui.screenshot()
    # 캡쳐된 이미지를 NumPy 배열로 변환
    img = cv2.cvtColor(np.array(screenshot), cv2.COLOR_RGB2BGR)
    # 이미지 내에서 원하는 영역 지정 (x, y, w, h)
    roi = (540, 200, 250, 700)
    # 지정한 영역만 추출하여 이미지 자르기
    img_roi = img[roi[1]:roi[1]+roi[3], roi[0]:roi[0]+roi[2]]
    # 추출한 이미지에 대해 OCR 수행
    text = ocr_image(img_roi)
    return text

def main():
    text_data = ocr_screen()

    # 추출된 텍스트 출력
    print("Extracted text:")
    print(text_data.encode('utf-8', 'ignore').decode('utf-8'))


    conn = connect_to_db()
    insert_data(conn, text_data)
    conn.close()

if __name__ == "__main__":
    main()