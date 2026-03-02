let email=document.getElementById("email");
let DOB=document.getElementById("dob");

email.innerText=sessionStorage.getItem("user_email");
DOB.innerText=sessionStorage.getItem("user_dob");