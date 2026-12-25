async function initBackground() {
    const canvasElement = document.querySelector("#glcanvas");

    const response = await fetch("assets/shaders/backgroundShader.frag");
    const shader = await response.text();

    const Glint = window.GlintCanvas;

    const canvas = new Glint.GlintCanvas({
        element: canvasElement,
        fragmentSource: shader,
        fps: 45,
        mobileFps: 30,
        alpha: true,
        premultipliedAlpha: false,

        textures: [
            {
                name: "uNoiseTex",
                src: "assets/textures/Noise.png"
            }
        ]
    });

    canvas.startRender();
}

initBackground();

async function initNavbar() {
    const canvasElement = document.querySelector("#glcanvas-navbar");
    const targetElement = document.querySelector("nav");

    console.log(canvasElement);

    if (!canvasElement) {
        throw new Error("Glint canvas element not found!");
    }

    const response = await fetch("assets/shaders/navShader.frag");
    const shader = await response.text();

    const Glint = window.GlintCanvas;

    const canvas = new Glint.GlintCanvas({
        element: canvasElement,
        targetElement: targetElement,
        fragmentSource: shader,
        fps: 45,
        mobileFps: 30
    });

    canvas.startRender();
}

initNavbar();