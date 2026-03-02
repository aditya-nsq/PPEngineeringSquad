let email=document.getElementById("email");
let DOB=document.getElementById("dob");

email.innerText=sessionStorage.getItem("user_email");

const date = new Date(sessionStorage.getItem("user_dob"));

const formatted = date.toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric"
});

DOB.innerText=formatted;    