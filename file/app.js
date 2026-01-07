const header = document.querySelector("header");
const nav = document.querySelector("nav");
const navbarMenuBtn =document.querySelector(".navbar-menu-btn");

function navIsActive() {
    header.classList.toggle("active");
    nav.classList.toggle("active");
    navbarMenuBtn.classList.toggle("active");
}

navbarMenuBtn.addEventListener("click" ,navIsActive);


const navbarForm = document.querySelector(".navbar-form");

const navbarFormClose = document.querySelector(".navbar-form-close");

const navbarSearchBtn = document.querySelector(".navbar-search-btn");

const searchBarIsActive = () => navbarForm.classList.toggle("active");

navbarSearchBtn.addEventListener("click", searchBarIsActive);

navbarFormClose.addEventListener("click", searchBarIsActive);