// const projectScrollLink = document.getElementById("projects-scroll-link");

// Transition
const overviewSection = document.getElementById("about-me-section");
const projectsSection = document.getElementById("projects-section");
// const contactSection = document.getElementById("contact-section");

const overviewButton = document.querySelector("#about-me-section-nav-button");
const projectsButton = document.querySelector("#projects-section-nav-button");
// const contactButton = document.querySelector("#contact-section-nav-button");

function showSection(section) {
    if (!section.classList.contains("hidden")) return;
    
    section.classList.remove("hidden");
    section.classList.add("fade-out");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            section.classList.remove("fade-out");
        });
    });
}
function hideSection(section) {
    if (section.classList.contains("hidden")) return;

    section.classList.add("fade-out");

    section.addEventListener("transitionend", function handler(e) {
        if (e.propertyName !== "opacity") return;

        section.classList.add("hidden");
        section.removeEventListener("transitionend", handler);
    });
}
function switchSection(target) {
    const sections = [
        overviewSection,
        projectsSection
        // contactSection
    ];

    sections.forEach(section => {
        if (section === target) {
            section.classList.remove("hidden");
            section.classList.remove("fade-out");
        } else {
            section.classList.add("hidden");
        }
    });
}


overviewButton.addEventListener('click', (e) => {
    showSection(overviewSection);
    hideSection(projectsSection);
    // hideSection(contactSection);

    overviewButton.classList.add("active");
    projectsButton.classList.remove("active");
    // contactButton.classList.remove("active");
});
projectsButton.addEventListener('click', (e) => {
    showSection(projectsSection);
    hideSection(overviewSection);
    // hideSection(contactSection);

    projectsButton.classList.add("active");
    overviewButton.classList.remove("active");
    // contactButton.classList.remove("active");
});/*
contactButton.addEventListener('click', (e) => {
    showSection(contactSection);
    hideSection(overviewSection);
    hideSection(projectsSection);

    // switchSection(contactSection);

    contactButton.classList.add("active");
    projectsButton.classList.remove("active");
    overviewButton.classList.remove("active");
});*/