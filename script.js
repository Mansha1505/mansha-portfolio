/* ================= SMOOTH SCROLL FOR NAVBAR ================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

link.addEventListener("click", function(e){

const targetId = this.getAttribute("href");

if(targetId.startsWith("#")){

e.preventDefault();

const targetSection = document.querySelector(targetId);

if(targetSection){
targetSection.scrollIntoView({
behavior:"smooth"
});
}

}

});

});


const projectButton = document.querySelector(".hero-text button");

if(projectButton){

projectButton.addEventListener("click", () => {

const projectSection = document.querySelector("#projects");

if(projectSection){
projectSection.scrollIntoView({
behavior:"smooth"
});
}

});

}


const form = document.querySelector(".contact form");

if(form){

form.addEventListener("submit", function(e){

const name = form.querySelector("input[type='text']").value.trim();
const email = form.querySelector("input[type='email']").value.trim();
const message = form.querySelector("textarea").value.trim();

if(name === "" || email === "" || message === ""){

alert("Please fill in all fields before submitting.");

e.preventDefault();

}

});

}


const sections = document.querySelectorAll("section");

function revealSections(){

sections.forEach(section => {

const sectionTop = section.getBoundingClientRect().top;

const screenHeight = window.innerHeight;

if(sectionTop < screenHeight - 100){

section.style.opacity = "1";
section.style.transform = "translateY(0)";

}

});

}

window.addEventListener("scroll", revealSections);


sections.forEach(section => {

section.style.opacity = "0";
section.style.transform = "translateY(40px)";
section.style.transition = "all 0.6s ease";

});


revealSections();
