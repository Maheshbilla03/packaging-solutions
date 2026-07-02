const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");
const icon = document.querySelector(".menu-btn i");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");

    if(menu.classList.contains("active")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    }else{
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }
});