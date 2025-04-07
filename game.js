const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
    x: 50,
    y: 300,
    width: 30,
    height: 40,
    color: '#e52521',
    velocityX: 0,
    velocityY: 0,
    speed: 4,
    gravity: 0.5,
    jumpPower: -10,
    grounded: false
};

const keys = {};

window.addEventListener('keydown', (e) => keys[e.key] = true);
window.addEventListener('keyup', (e) => keys[e.key] = false);

function update() {
    if (keys['ArrowRight'] || keys['d']) player.velocityX = player.speed;
    else if (keys['ArrowLeft'] || keys['a']) player.velocityX = -player.speed;
    else player.velocityX = 0;

    if ((keys['ArrowUp'] || keys['w'] || keys[' ']) && player.grounded) {
        player.velocityY = player.jumpPower;
        player.grounded = false;
    }

    player.velocityY += player.gravity;
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Floor collision
    if (player.y + player.height >= 360) {
        player.y = 360 - player.height;
        player.velocityY = 0;
        player.grounded = true;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Render floor
    ctx.fillStyle = '#c84c0c';
    ctx.fillRect(0, 360, canvas.width, 40);

    // Render Player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
