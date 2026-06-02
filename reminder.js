//goals of project
//create new card
//save data in local storage
//show cards from local storage
//handle buttons
//handle filters




//selections of tags 
let addNote = document.querySelector("#add-note"); //seletion of + icon
let deletenote = document.querySelector("#delete-note"); //selection of delete icon
let form_container = document.querySelector(".form-container"); //selection of form container
let close_form = document.querySelector(".closeForm");


const form = document.querySelector("form");

const imageInput = form.querySelector(
    'input[placeholder="https://example.com/photo.jpg"]'
);

const fullNameInput = form.querySelector(
    'input[placeholder="Enter full name"]'
);

const homeTownInput = form.querySelector(
    'input[placeholder="Enter home town"]'
);

const purposeInput = form.querySelector(
    'input[placeholder="e.g., Quick appointment note"]'
);

const categoryInputs = form.querySelectorAll(
    'input[name="category"]'
);

const submitBtn = form.querySelector(".submit-btn");

const stack = document.querySelector(".stack");
const upbtn = document.querySelector("#upBtn");
const downbtn = document.querySelector("#downBtn");




//code start here

function savetoLocalstorage(obj) //func to save  form data to local storage
{
    //extract old task from local storage
    if (localStorage.getItem("Task") === null)  //check if localstorage task is empty
    {
        let oldTask = []; //create empty oldtask array
        oldTask.push(obj); //push object means new task  to oldtask array
        JSON.stringify(oldTask); //convert array to string 
        localStorage.setItem("Task", JSON.stringify(oldTask)); //save oldtask array to local storage task
    }
    else
    {
        let oldTask = localStorage.getItem("Task"); //get existing task from localstorage
        oldTask = JSON.parse(oldTask); //convert  task to array
        oldTask.push(obj); //push new task to array
        localStorage.setItem("Task", JSON.stringify(oldTask)); //save task to local storage by converting into string 
    }
}








addNote.addEventListener("click", function (){
    form_container.style.display = "initial";
})


close_form.addEventListener("click",function (){
    form_container.style.display = "none";
})

deletenote.addEventListener('click', () => {
    let tasks = JSON.parse(localStorage.getItem('Task'));
    if (tasks && tasks.length > 0) {
        tasks.pop();
        localStorage.setItem('Task', JSON.stringify(tasks));
        showcards();
    } else {
        stack.innerHTML = "";
        updateStack();
    }
})


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const imageURL = imageInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();

    let selected = false;
    categoryInputs.forEach((i) => {
        if (i.checked) {
            selected = i.value;
        }
    });



    if (
        imageURL !== "" &&
        fullName !== "" &&
        homeTown !== "" &&
        purpose !== ""
    ) {
        console.log("Form Submitted Successfully");

        console.log({
            imageURL,
            fullName,
            homeTown,
            purpose,
        });
    }
    else {
        alert("Please fill all fields");
    }


    if (!selected)
    {
        alert("Please select a category");
        return;
    }


    savetoLocalstorage(
        {
            imageURL,
            fullName,
            homeTown,
            purpose,
            selected,
        }
    )


    form.reset();
    form_container.style.display = "none";
    showcards();
});



function showcards()
{
    let allTasks = JSON.parse(localStorage.getItem("Task"));
    stack.innerHTML = "";
    
    allTasks.forEach(function (task) {
        const stack = document.querySelector(".stack");


/* =========================
   CREATE CARD
========================= */

const card = document.createElement("div");
card.classList.add("card");


/* =========================
   CREATE AVATAR
========================= */

const avatar = document.createElement("img");

avatar.classList.add("avatar");

avatar.src = task.imageURL;

avatar.alt = "profile-photo";


/* =========================
   CREATE NAME
========================= */

const fullName = document.createElement("h2");

        fullName.textContent = task.fullName;


/* =========================
   CREATE INFO CONTAINER
========================= */

const infoContainer = document.createElement("div");

infoContainer.classList.add("info");


/* =========================
   CREATE HOMETOWN
========================= */

const homeTown = document.createElement("span");

homeTown.textContent = task.homeTown;


/* =========================
   CREATE PURPOSE
========================= */

const purpose = document.createElement("span");

purpose.textContent = task.purpose;


/* =========================
   APPEND INFO ITEMS
========================= */

infoContainer.appendChild(homeTown);

infoContainer.appendChild(purpose);


/* =========================
   CREATE BUTTON CONTAINER
========================= */

const buttons = document.createElement("div");

buttons.classList.add("buttons");


/* =========================
   CREATE CALL BUTTON
========================= */

const callBtn = document.createElement("button");

callBtn.classList.add("call");

callBtn.textContent = "Call";


/* =========================
   CREATE MESSAGE BUTTON
========================= */

const msgBtn = document.createElement("button");

msgBtn.classList.add("msg");

msgBtn.textContent = "Message";


/* =========================
   APPEND BUTTONS
========================= */

buttons.appendChild(callBtn);

buttons.appendChild(msgBtn);


/* =========================
   APPEND EVERYTHING TO CARD
========================= */

card.appendChild(avatar);

card.appendChild(fullName);

card.appendChild(infoContainer);

card.appendChild(buttons);


/* =========================
   APPEND CARD TO STACK
========================= */

stack.appendChild(card);
    });
    updateStack();
}


showcards();



function updateStack() { 
    const cards = document.querySelectorAll(".stack .card"); //selecting card
    
    cards.forEach((card, index) => {
        card.style.zIndex = cards.length - index; //setting z-index based on position
        card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`; //transform
        card.style.opacity = `${1 - index * 0.02}`; //opacity
    });

    // cards.forEach((card, i) => {
    //     if (i <=card) {
    //         card.style.display = "flex";
    //         card.style.zIndex = 3 - i;
    //         card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`;
    //         card.style.opacity = `${1 - i * 0.2}`;
    //     } else {
    //         card.style.display = "none";
    //     }
    // });

}




upbtn.addEventListener("click", function () {
    let lastChild = stack.lastElementChild;
    if (lastChild) {
        stack.insertBefore(lastChild, stack.firstElementChild);
        updateStack();
    }

    
})


downbtn.addEventListener("click", function () {
let firstChild = stack.firstElementChild;
    if (firstChild)
    {
        stack.appendChild(firstChild);
        updateStack();
    
     }

})