document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            const targetSection = link.getAttribute("data-target");
            navigateTo(targetSection);
        });
    });
});

function navigateTo(sectionId) {
    const sections = document.querySelectorAll(".page-section");
    sections.forEach(section => section.classList.remove("active"));

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add("active");

        const activeLink = document.querySelector(`.nav-link[data-target="${sectionId}"]`);
        if (activeLink) {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            activeLink.classList.add("active");
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}