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

const platforms = [
    { x: 150, y: 280, width: 90, height: 20 },
    { x: 300, y: 220, width: 120, height: 20 },
    { x: 500, y: 260, width: 80, height: 20 }
];

const keys = {};

window.addEventListener('keydown', (e) => keys[e.key] = true);
window.addEventListener('keyup', (e) => keys[e.key] = false);

function checkPlatformCollision(p, plat) {
    if (p.x < plat.x + plat.width &&
        p.x + p.width > plat.x &&
        p.y + p.height >= plat.y &&
        p.y + p.height <= plat.y + 12 &&
        p.velocityY >= 0) {
        p.y = plat.y - p.height;
        p.velocityY = 0;
        p.grounded = true;
    }
}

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

    player.grounded = false;

    // Check platform collision
    platforms.forEach(plat => checkPlatformCollision(player, plat));

    // Floor collision
    if (player.y + player.height >= 360) {
        player.y = 360 - player.height;
        player.velocityY = 0;
        player.grounded = true;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Floor
    ctx.fillStyle = '#c84c0c';
    ctx.fillRect(0, 360, canvas.width, 40);

    // Platforms
    ctx.fillStyle = '#fcb434';
    platforms.forEach(p => ctx.fillRect(p.x, p.y, p.width, p.height));

    // Player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
