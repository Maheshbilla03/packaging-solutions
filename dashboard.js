// Sidebar Toggle

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});

// Navigation

const links = document.querySelectorAll(".menu a");
const sections = document.querySelectorAll(".content");

links.forEach(link => {

    link.addEventListener("click", (e) => {

        e.preventDefault();

        const target = link.getAttribute("href").substring(1);

        sections.forEach(section => {
            section.classList.remove("active");
        });

        document
            .getElementById(target)
            .classList.add("active");

        if(window.innerWidth < 768){
            sidebar.classList.remove("active");
        }
    });

});

// Card Animation on Scroll

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

});

document.querySelectorAll(".card").forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});