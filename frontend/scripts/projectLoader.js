const gamesContainer = document.getElementById("games-container");
const graphicsContainer = document.getElementById("graphics-container");

class Project {
    constructor(elementId, data) {
        this.id = elementId;
        this.category = data.category;
        // this.tags = new DOMTokenList();
        // data.tags.forEach(tag => { this.tags.add(tag) });
    }

    hasTag(tag) {
        // return this.tags.contains(tag);
        return true;
    }

    showProjectCard() {
        const card = document.querySelector("#" + this.id);
        card.classList.remove('hidden');
    }    
    hideProjectCard() {
        const card = document.querySelector("#" + this.id);
        card.classList.add('hidden');
    }    
}

let projectList = [];

async function LoadProjects() {
    const response = await fetch("data/projects.json");
    const projects = await response.json();

    projectList.length = projects.length;

    const container = document.querySelector(".projects-container");

    let projectsCount = 0;

    projects.forEach(project => {
        const elementId = "project-card-" + projectsCount.toString();

        const child = document.createElement("article");
        child.classList.add("project-card");
        child.id = elementId;

        projectList[projectsCount] = new Project(elementId, project);
        child.innerHTML = `
            <h3 class="project-title">${project.title}</h3>
            <div class="project-media">
                <img src="${project.cover_image}" alt="Project screenshot" id="project-cover-image">
                <div class="project-tags"></div>
            </div>
            <div class="project-body">
                <p class="project-desc">${project.description}</p>
                <div class="project-link-container"></div>
            </div>
        `;
        const stackContainer = child.querySelector(".project-tags");

        project.tags.forEach(tag => {
            const tagBox = stackContainer.appendChild(document.createElement("a"))
            tagBox.textContent = tag;
        });

        const linksContainer = child.querySelector(".project-link-container");
        const links = Object.entries(project.links);

        links.forEach(([text, url]) => {
            const linkTag = linksContainer.appendChild(document.createElement("a"))
            linkTag.classList = "project-link"
            linkTag.textContent = text;

            if (url != "") {
                linkTag.href = url;
                linkTag.target = '_blank';
            }
        });

        container.appendChild(child);

        projectsCount++;
    });
}

LoadProjects();

function showProjectWithCategory(index) {
    projectList.forEach(project => {
        if (index == -1) {
            project.showProjectCard();
        }
        else if (project.category == index) {
            project.showProjectCard();
        }
        else {
            project.hideProjectCard();
        }
    });
}

const allCategoryButton = document.querySelector("#all-project-filter-button");
const gamesCategoryButton = document.querySelector("#games-project-filter-button");
const renderingCategoryButton = document.querySelector("#rendering-project-filter-button");

allCategoryButton.addEventListener("click", e => {
    showProjectWithCategory(-1);

    allCategoryButton.classList.add('active');
    gamesCategoryButton.classList.remove('active');
    renderingCategoryButton.classList.remove('active');
});
gamesCategoryButton.addEventListener("click", e => {
    showProjectWithCategory(0);

    gamesCategoryButton.classList.add('active');
    allCategoryButton.classList.remove('active');
    renderingCategoryButton.classList.remove('active');
});
renderingCategoryButton.addEventListener("click", e => {
    showProjectWithCategory(1);

    renderingCategoryButton.classList.add('active');
    allCategoryButton.classList.remove('active');
    gamesCategoryButton.classList.remove('active');
});