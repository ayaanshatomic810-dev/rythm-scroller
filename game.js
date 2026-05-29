const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const gravity = 0.8;

const player = {
    x: 150,
    y: 400,
    size: 40,
    vy: 0,
    jumping: false,
    rotation: 0
};

let playing = false;
let progress = 0;
let levelLength = 2500;
let completed = false;

/* -------------------------
   LOAD CUSTOM LEVEL
-------------------------- */

let level = [];

const saved = localStorage.getItem("customLevel");

if (saved) {

    const custom = JSON.parse(saved);

    custom.forEach(obj => {

        level.push({
            x: obj.x + 700,
            w: 50,
            h: 50
        });

    });

} else {

    level = [
        { x: 700, w: 50, h: 50 },
        { x: 1000, w: 50, h: 50 },
        { x: 1300, w: 50, h: 50 },
        { x: 1600, w: 50, h: 50 },
        { x: 1900, w: 50, h: 50 }
    ];

}

/* -------------------------
   PLAY BUTTON
-------------------------- */

const playBtn = document.getElementById("playBtn");

if (playBtn) {
    playBtn.onclick = () => {
        playing = true;
    };
}

/* -------------------------
   INPUT
-------------------------- */

document.addEventListener("keydown", e => {

    if (e.code === "Space") {

        if (!playing)
            playing = true;

        if (!player.jumping) {

            player.vy = -15;
            player.jumping = true;

        }
    }

});

/* -------------------------
   COLLISION
-------------------------- */

function collide(o) {

    return (
        player.x < o.x + o.w &&
        player.x + player.size > o.x &&
        player.y < o.y + o.h &&
        player.y + player.size > o.y
    );

}

/* -------------------------
   RESET
-------------------------- */

function reset() {

    player.y = 400;
    player.vy = 0;
    player.rotation = 0;
    player.jumping = false;

    progress = 0;
    completed = false;

    level.forEach((o, i) => {

        o.x = 700 + (i * 300);

    });

}

/* -------------------------
   UPDATE
-------------------------- */

function update() {

    if (!playing || completed)
        return;

    player.vy += gravity;
    player.y += player.vy;

    if (player.y > 400) {

        player.y = 400;
        player.vy = 0;
        player.jumping = false;
        player.rotation = 0;

    }

    if (player.jumping) {

        player.rotation += 0.15;

    }

    progress += 5;

    level.forEach(o => {

        o.x -= 5;

        if (
            collide({
                x: o.x,
                y: 450,
                w: o.w,
                h: o.h
            })
        ) {

            reset();

        }

    });

    if (progress >= levelLength) {

        completed = true;

    }

}

/* -------------------------
   DRAW PLAYER
-------------------------- */

function drawPlayer() {

    ctx.save();

    ctx.translate(
        player.x + player.size / 2,
        player.y + player.size / 2
    );

    ctx.rotate(player.rotation);

    ctx.fillStyle = "#00ffff";

    ctx.fillRect(
        -player.size / 2,
        -player.size / 2,
        player.size,
        player.size
    );

    ctx.restore();

}

/* -------------------------
   PROGRESS BAR
-------------------------- */

function drawProgressBar() {

    ctx.fillStyle = "#222";

    ctx.fillRect(
        20,
        20,
        300,
        20
    );

    ctx.fillStyle = "#00ff88";

    ctx.fillRect(
        20,
        20,
        (progress / levelLength) * 300,
        20
    );

}

/* -------------------------
   COMPLETION SCREEN
-------------------------- */

function drawCompletionScreen() {

    if (!completed)
        return;

    ctx.fillStyle =
        "rgba(0,0,0,0.75)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "white";
    ctx.font = "60px Arial";

    ctx.fillText(
        "LEVEL COMPLETE!",
        canvas.width / 2 - 250,
        canvas.height / 2
    );

}

/* -------------------------
   DRAW
-------------------------- */

function draw() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // background
    ctx.fillStyle = "#0f172a";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // ground
    ctx.fillStyle = "#444";

    ctx.fillRect(
        0,
        440,
        canvas.width,
        100
    );

    // spikes
    level.forEach(o => {

        ctx.fillStyle = "#ff0066";

        ctx.beginPath();

        ctx.moveTo(o.x, 500);
        ctx.lineTo(o.x + o.w / 2, 450);
        ctx.lineTo(o.x + o.w, 500);

        ctx.fill();

    });

    drawPlayer();
    drawProgressBar();
    drawCompletionScreen();

}

/* -------------------------
   GAME LOOP
-------------------------- */

function loop() {

    update();
    draw();

    requestAnimationFrame(loop);

}

loop();