const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".form");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn =>
            btn.classList.remove("active")
        );

        forms.forEach(form =>
            form.classList.remove("active")
        );

        tab.classList.add("active");

        document
        .getElementById(tab.dataset.tab)
        .classList.add("active");
    });

});