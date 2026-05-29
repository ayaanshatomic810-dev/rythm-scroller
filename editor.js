const canvas = document.getElementById("editorCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 100;

const GRID = 50;
let objects = [];

// Load existing level if it exists
const saved = localStorage.getItem("customLevel");

if (saved) {
    objects = JSON.parse(saved);
}

canvas.addEventListener("click", (e) => {

    const rect = canvas.getBoundingClientRect();

    const x =
        Math.floor((e.clientX - rect.left) / GRID) * GRID;

    const y =
        Math.floor((e.clientY - rect.top) / GRID) * GRID;

    objects.push({
        type: "spike",
        x: x,
        y: y
    });
});

document
.getElementById("clearBtn")
.addEventListener("click", () => {

    objects = [];
    localStorage.removeItem("customLevel");

});

document
.getElementById("saveBtn")
.addEventListener("click", () => {

    localStorage.setItem(
        "customLevel",
        JSON.stringify(objects)
    );

    alert("Level Saved!");

});

function drawGrid() {

    ctx.strokeStyle = "#333";

    for (let x = 0; x < canvas.width; x += GRID) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

    }

    for (let y = 0; y < canvas.height; y += GRID) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

    }
}

function drawObjects() {

    objects.forEach(obj => {

        if (obj.type === "spike") {

            ctx.fillStyle = "#ff0066";

            ctx.beginPath();
            ctx.moveTo(obj.x, obj.y + GRID);
            ctx.lineTo(obj.x + GRID / 2, obj.y);
            ctx.lineTo(obj.x + GRID, obj.y + GRID);
            ctx.fill();

        }

    });
}

function loop() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawGrid();
    drawObjects();

    requestAnimationFrame(loop);
}

loop();