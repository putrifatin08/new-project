//1. select HTML elements from the page
const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn =document.querySelector(".btn-reset");

//2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit",function(event){
//prevent the browser from reloading the page
event.preventDefault();

//read and trim extra spaces from input values
const fullName = document.getElementById("fullname").value.trim();
const email = document.getElementById("email").value.trim();
const purposeSelect = document.getElementById("purpose");
const message = document.getElementById("message").value.trim();

//clear previous messages styling
messageBox.className = "";

//Check 1: Required fields must not be empty
if (fullName === "" || email === "" || message === ""){
    messageBox.textContent = "Please fill in your full name,and message.";
    messageBox.className = "msg-error";
    return;
}

//Check 3. Minimum message length
if (message.length < 10){
    messageBox.textContent = "Your message must be at least 10 characters long.";
    messageBox.className = "msg-error";
    return;
}

//success: show confirmation message and clear the form
messageBox.textContent = `Thank you, ${fullName}! Your "${purposeText}" message has been received.`;
messageBox.className = "msg-success";
contactForm.reset();

});

//3. Clear the feedback message when clicking "clear form"
resetBtn.addEventListener("click", function(){
    messageBox.textContent = "";
    messageBox.className = "";
});

