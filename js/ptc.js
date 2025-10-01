
const DaedoEmployees = {
    name: ["LEEJH","JANGYJ"],
    phonenumber: "0536043160",
    email: "curly2620@nate.com",
    status: function (kind) {
        return DaedoEmployees.name[0] + " Code is " + kind
    }
}

console.log(DaedoEmployees.name[1]) 
const kind = DaedoEmployees.status("Hpp")
console.log(kind)

if(kind == "Hpp") {
    console.log("Hpp")
} else if (kind == "Ang")  {W
    console.log("not Hpp")
} else {
    console.log("Enou")
}

//W
//const title = document.getElementById("title");
//console.log(document.getElementById("title"))
//title.innerText = "Got U"
//console.log(title.ariaReadOnly)


//
const EventTitle = document.querySelector(".title h1");
EventTitle.innerText = "DAEDO SFA WEB SITE";
//console.dir(EventTitle)
//EventTitle.style.color = "red"; 
//EventTitle.style.backgroundColor = "tomato";

function HandleMouseClick(){
    const activeClass = "active"          

    if (EventTitle.className === activeClass){

        EventTitle.className = "";

    } else {
      
        EventTitle.className = activeClass;

    }
}

EventTitle.addEventListener("click",HandleMouseClick);
