const steps =
document.querySelectorAll(".step");

const progressBar =
document.getElementById("progressBar");

let currentStep = 0;
function showStep(index){

    steps.forEach(step=>{

        step.classList.remove("active");
    });

    steps[index].classList.add("active");

    progressBar.style.width =
    ((index + 1)/steps.length)*100 + "%";
}
document.getElementById("next1")
.addEventListener("click",()=>{

    const name =
    document.getElementById("name").value;

    if(name===""){

        alert("Enter Name");
        return;
    }

    saveData();

    currentStep++;

    showStep(currentStep);
});
document.getElementById("prev1")
.addEventListener("click",()=>{

    currentStep--;

    showStep(currentStep);
});

document.getElementById("prev2")
.addEventListener("click",()=>{

    currentStep--;

    showStep(currentStep);
});
document.getElementById("next2")
.addEventListener("click",()=>{

    const email =
    document.getElementById("email").value;

    if(email===""){

        alert("Enter Email");
        return;
    }

    saveData();

    document.getElementById("summary")
    .innerHTML=

    `
    <p><b>Name:</b>
    ${document.getElementById("name").value}</p>

    <p><b>Email:</b>
    ${email}</p>
    `;

    currentStep++;

    showStep(currentStep);
});
document.getElementById("submitBtn")
.addEventListener("click",()=>{

    alert("Form Submitted Successfully!");

    localStorage.clear();
});
function saveData(){

    localStorage.setItem(
        "name",
        document.getElementById("name").value
    );

    localStorage.setItem(
        "email",
        document.getElementById("email").value
    );
}
window.onload=()=>{

    const savedName =
    localStorage.getItem("name");

    const savedEmail =
    localStorage.getItem("email");

    if(savedName){

        document.getElementById("name").value =
        savedName;
    }

    if(savedEmail){

        document.getElementById("email").value =
        savedEmail;
    }

    showStep(currentStep);
}
