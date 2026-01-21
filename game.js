const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const tileSize = 16;
const map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,0,1,1,1,0,1],
    [1,0,1,0,0,1,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,1,0,1],
    [1,0,1,0,0,1,0,1,0,1,0,1,1,1,1,1,1,0,1,0,1,0,0,1,0,1,0,1],
    [1,0,1,1,1,1,0,1,0,1,0,0,0,0,0,0,0,0,1,0,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,1,1,1,1,1,1,1,1,0,1,0,0,0,0,0,0,1,0,1],
    [1,1,1,1,1,1,0,1,0,0,0,1,1,1,1,0,0,0,1,0,1,1,1,1,1,1,0,1],
    [0,0,0,0,0,1,0,1,1,1,0,0,0,0,0,0,1,1,1,0,1,0,0,0,0,0,0,1],
    [1,1,1,1,0,1,0,1,0,0,0,1,1,1,1,0,0,0,1,0,1,0,1,1,1,1,1,1],
    [1,0,0,1,0,1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,1,0,1,0,0,0,0,1],
    [1,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const pacman = {
    x: 1,
    y: 1,
    dx: 0,
    dy: 0,
    radius: tileSize/2 - 2,
    color: 'yellow',
    mouth: 0.25,
    dir: 0
};

function drawMap() {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 1) {
                ctx.fillStyle = '#00f';
                ctx.fillRect(col * tileSize, row * tileSize, tileSize, tileSize);
            } else {
                ctx.fillStyle = '#111';
                ctx.fillRect(col * tileSize, row * tileSize, tileSize, tileSize);
                // Draw dots
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(col * tileSize + tileSize/2, row * tileSize + tileSize/2, 2, 0, 2 * Math.PI);
                ctx.fill();
            }
        }
    }
}

function drawPacman() {
    ctx.save();
    ctx.translate(pacman.x * tileSize + tileSize/2, pacman.y * tileSize + tileSize/2);
    ctx.rotate(pacman.dir * Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, pacman.radius, pacman.mouth * Math.PI, (2 - pacman.mouth) * Math.PI);
    ctx.closePath();
    ctx.fillStyle = pacman.color;
    ctx.fill();
    ctx.restore();
}

function movePacman() {
    const newX = pacman.x + pacman.dx;
    const newY = pacman.y + pacman.dy;
    if (map[newY] && map[newY][newX] === 0) {
        pacman.x = newX;
        pacman.y = newY;
    }
}

function eatDot() {
    if (map[pacman.y][pacman.x] === 0) {
        map[pacman.y][pacman.x] = 2; // Eaten
    }
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    movePacman();
    eatDot();
    drawPacman();
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp')    { pacman.dx = 0; pacman.dy = -1; pacman.dir = 3; }
    if (e.key === 'ArrowDown')  { pacman.dx = 0; pacman.dy = 1;  pacman.dir = 1; }
    if (e.key === 'ArrowLeft')  { pacman.dx = -1; pacman.dy = 0; pacman.dir = 2; }
    if (e.key === 'ArrowRight') { pacman.dx = 1; pacman.dy = 0;  pacman.dir = 0; }
});

gameLoop();
