const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let score = 0;
let gameOver = false;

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

const enemies = [
    { x: 400, y: 335, width: 25, height: 25, speed: -1.5, alive: true }
];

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
    if (gameOver) return;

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

    platforms.forEach(plat => checkPlatformCollision(player, plat));

    if (player.y + player.height >= 360) {
        player.y = 360 - player.height;
        player.velocityY = 0;
        player.grounded = true;
    }

    // Enemies movement & collision
    enemies.forEach(enemy => {
        if (!enemy.alive) return;
        enemy.x += enemy.speed;
        if (enemy.x <= 350 || enemy.x >= 600) enemy.speed *= -1;

        // Player collision with enemy
        if (player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y) {
            
            // Stomp check
            if (player.velocityY > 0 && player.y + player.height < enemy.y + 15) {
                enemy.alive = false;
                player.velocityY = -6;
                score += 100;
            } else {
                gameOver = true;
            }
        }
    });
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

    // Enemies
    ctx.fillStyle = '#a04000';
    enemies.forEach(e => {
        if (e.alive) ctx.fillRect(e.x, e.y, e.width, e.height);
    });

    // Score UI
    ctx.fillStyle = '#ffffff';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 20, 30);

    if (gameOver) {
        ctx.fillStyle = '#ff0000';
        ctx.font = '36px Arial';
        ctx.fillText('Game Over', 320, 200);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
