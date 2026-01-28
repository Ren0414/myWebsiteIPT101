document.addEventListener("DOMContentLoaded", () => {
    const pages = document.querySelectorAll(".page");
    const navLinks = document.querySelectorAll(".nav-link");

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove("active");
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        document.getElementById(pageId).classList.add("active");
        document.querySelector(`[data-page="${pageId}"]`).classList.add("active");
    }

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            showPage(link.dataset.page);
        });
    });

    showPage("home");
});