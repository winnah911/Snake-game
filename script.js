const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
const particleCount = 200;
let formingText = false;
let formationProgress = 0;
let textFormed = false;
let disperseTime = 0;

function getWinnahPositions() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 + 30;
    const fontSize = Math.min(canvas.width, canvas.height) * 0.12;
    const letterSpacing = fontSize * 0.9;
    const letterHeight = fontSize;
    const letterWidth = fontSize * 0.7;
    
    const positions = [];
    
    const wX = centerX - letterSpacing * 2.5;
    for (let i = 0; i <= 10; i++) {
        positions.push({x: wX, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: wX + (i / 8) * (letterWidth * 0.3), y: centerY + letterHeight - (i / 8) * (letterHeight * 0.4)});
    }
    for (let i = 0; i <= 6; i++) {
        positions.push({x: wX + letterWidth * 0.5, y: centerY + letterHeight * 0.6 + (i / 6) * (letterHeight * 0.4)});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: wX + letterWidth * 0.7 + (i / 8) * (letterWidth * 0.3), y: centerY + letterHeight * 0.6 + (i / 8) * (letterHeight * 0.4)});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: wX + letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    
    const iX = centerX - letterSpacing * 1.5;
    for (let i = 0; i <= 6; i++) {
        positions.push({x: iX + (i / 6) * letterWidth, y: centerY});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: iX + letterWidth * 0.5, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 6; i++) {
        positions.push({x: iX + (i / 6) * letterWidth, y: centerY + letterHeight});
    }
    
    const n1X = centerX - letterSpacing * 0.5;
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n1X, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n1X + (i / 10) * letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n1X + letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    
    const n2X = centerX + letterSpacing * 0.5;
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n2X, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n2X + (i / 10) * letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: n2X + letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    
    const aX = centerX + letterSpacing * 1.5;
    for (let i = 0; i <= 8; i++) {
        positions.push({x: aX + (i / 8) * (letterWidth * 0.5), y: centerY + letterHeight - (i / 8) * letterHeight});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: aX + letterWidth * 0.5 + (i / 8) * (letterWidth * 0.5), y: centerY + (i / 8) * letterHeight});
    }
    for (let i = 0; i <= 6; i++) {
        positions.push({x: aX + letterWidth * 0.25 + (i / 6) * (letterWidth * 0.5), y: centerY + letterHeight * 0.6});
    }
    for (let i = 0; i <= 6; i++) {
        positions.push({x: aX + letterWidth * 0.25 + (i / 6) * (letterWidth * 0.5), y: centerY + letterHeight * 0.65});
    }
    
    const hX = centerX + letterSpacing * 2.5;
    for (let i = 0; i <= 10; i++) {
        positions.push({x: hX, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 10; i++) {
        positions.push({x: hX + letterWidth, y: centerY + (i / 10) * letterHeight});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: hX + (i / 8) * letterWidth, y: centerY + letterHeight * 0.45});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: hX + (i / 8) * letterWidth, y: centerY + letterHeight * 0.5});
    }
    for (let i = 0; i <= 8; i++) {
        positions.push({x: hX + (i / 8) * letterWidth, y: centerY + letterHeight * 0.55});
    }
    
    return positions;
}

for (let i = 0; i < particleCount; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;
    
    if (Math.random() < 0.3) {
        y = canvas.height * 0.6 + Math.random() * canvas.height * 0.4;
    }
    
    particles.push({
        x: x,
        y: y,
        originalX: x,
        originalY: y,
        targetX: x,
        targetY: y,
        radius: Math.random() * 2 + 2,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.6 + 0.4,
        assigned: false,
        moveSpeed: 0.006 + Math.random() * 0.008
    });
}

setTimeout(() => {
    formingText = true;
    const winnahPositions = getWinnahPositions();
    
    particles.forEach((particle, index) => {
        if (index < winnahPositions.length) {
            particle.targetX = winnahPositions[index].x;
            particle.targetY = winnahPositions[index].y;
            particle.assigned = true;
        } else {
            const randomPos = winnahPositions[Math.floor(Math.random() * winnahPositions.length)];
            particle.targetX = randomPos.x + (Math.random() - 0.5) * 25;
            particle.targetY = randomPos.y + (Math.random() - 0.5) * 25;
        }
    });
}, 4000);

setTimeout(() => {
    if (formingText) {
        textFormed = true;
        disperseTime = Date.now();
        
        particles.forEach(particle => {
            particle.targetX = Math.random() * canvas.width;
            let newY = Math.random() * canvas.height;
            if (Math.random() < 0.4) {
                newY = canvas.height * 0.5 + Math.random() * canvas.height * 0.5;
            }
            particle.targetY = newY;
        });
        
        setTimeout(() => {
            textFormed = false;
            const winnahPositions = getWinnahPositions();
            
            particles.forEach((particle, index) => {
                if (index < winnahPositions.length) {
                    particle.targetX = winnahPositions[index].x;
                    particle.targetY = winnahPositions[index].y;
                } else {
                    const randomPos = winnahPositions[Math.floor(Math.random() * winnahPositions.length)];
                    particle.targetX = randomPos.x + (Math.random() - 0.5) * 25;
                    particle.targetY = randomPos.y + (Math.random() - 0.5) * 25;
                }
            });
        }, 6000);
    }
}, 12000);

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
        
        if (formingText) {
            const dx = particle.targetX - particle.x;
            const dy = particle.targetY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 3) {
                particle.x += dx * particle.moveSpeed;
                particle.y += dy * particle.moveSpeed;
            } else {
                particle.x += (Math.random() - 0.5) * 0.8;
                particle.y += (Math.random() - 0.5) * 0.8;
            }
            
        } else {
            particle.x += particle.dx;
            particle.y += particle.dy;
            
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
        }
        
        particle.opacity += (Math.random() - 0.5) * 0.02;
        particle.opacity = Math.max(0.3, Math.min(0.8, particle.opacity));
    });
    
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    if (formingText) {
        const winnahPositions = getWinnahPositions();
        particles.forEach((particle, index) => {
            if (index < winnahPositions.length) {
                particle.targetX = winnahPositions[index].x;
                particle.targetY = winnahPositions[index].y;
            }
        });
    }
});

animateParticles();

let selectedSkin = 'green';
let selectedDifficulty = 'normal';

document.querySelectorAll('.skin-option').forEach(skinEl => {
    skinEl.addEventListener('click', () => {
        document.querySelectorAll('.skin-option').forEach(s => s.classList.remove('skin-selected'));
        skinEl.classList.add('skin-selected');
        selectedSkin = skinEl.dataset.skin;
    });
});

document.querySelectorAll('.btn-difficulty').forEach(diffBtn => {
    diffBtn.addEventListener('click', () => {
        document.querySelectorAll('.btn-difficulty').forEach(b => b.classList.remove('selected'));
        diffBtn.classList.add('selected');
        selectedDifficulty = diffBtn.dataset.difficulty;
    });
});

document.getElementById('startBtn').addEventListener('click', () => {
    const btn = document.getElementById('startBtn');
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = '';
        document.getElementById('menu-container').style.display = 'none';
        document.getElementById('game-container').style.display = 'flex';
        initGame(selectedSkin, selectedDifficulty);
    }, 150);
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Enter' || e.code === 'Space') {
        document.getElementById('startBtn').click();
    }
});

// ===== GAME LOGIC =====
const gameCanvas = document.getElementById("game");
const gameCtx = gameCanvas.getContext("2d");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const finalScoreText = document.getElementById("finalScore");
const gameOverScreen = document.getElementById("gameOverScreen");
const speedInfo = document.getElementById("speedInfo");
const restartBtn = document.getElementById("restartBtn");
const exitBtn = document.getElementById("exitBtn");
const particleCanvas = document.getElementById("particles");
const pCtx = particleCanvas.getContext("2d");
const backToMenuBtn = document.getElementById("back-to-menu");

const grid = 20;
let snake = [];
let dx = 0;
let dy = 0;
let food = null;
let score = 0;
let highScore = 0;
let gameRunning = false;
let enemy = { x: 0, y: 0, dx: 0, dy: 0, lastMove: 0 };
let lastMoveTime = 0;
let moveDelay = 150;
let speedLevel = 1;
let animationFrameId = null;
let backgroundOffset = 0;
let difficulty = "normal";
let gameParticles = [];
let currentSkin = "green";

highScore = localStorage.getItem('snakeHighScore') || 0;
highScoreText.textContent = highScore;

function initGameParticles() {
    gameParticles = [];
    const particleCount = Math.floor(window.innerWidth * window.innerHeight / 15000);
    
    for (let i = 0; i < particleCount; i++) {
        gameParticles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2,
            opacity: Math.random() * 0.3 + 0.1
        });
    }
    
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

function updateGameParticles() {
    pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    
    gameParticles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        if (particle.x < 0 || particle.x > particleCanvas.width || 
            particle.y < 0 || particle.y > particleCanvas.height) {
            particle.x = Math.random() * particleCanvas.width;
            particle.y = Math.random() * particleCanvas.height;
        }
        
        pCtx.beginPath();
        pCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        pCtx.fill();
    });
    
    requestAnimationFrame(updateGameParticles);
}

function initGame(skin, difficultyLevel) {
    currentSkin = skin;
    difficulty = difficultyLevel === "sulit" ? "hard" : "normal";
    
    snake = [{ x: 160, y: 160 }];
    dx = grid;
    dy = 0;
    score = 0;
    speedLevel = 1;
    moveDelay = difficulty === "normal" ? 150 : 100;
    scoreText.textContent = score;
    speedInfo.textContent = difficulty === "normal" ? "Speed: Normal" : "Speed: Fast";
    gameRunning = true;
    gameOverScreen.style.display = "none";
    backgroundOffset = 0;
    
    enemy = {
        x: Math.floor(Math.random() * (gameCanvas.width / grid)) * grid,
        y: Math.floor(Math.random() * (gameCanvas.height / grid)) * grid,
        dx: grid,
        dy: 0,
        lastMove: 0,
        moveCounter: 0
    };
    
    randomFood();
    lastMoveTime = performance.now();
    
    gameCanvas.focus();
    
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    animationFrameId = requestAnimationFrame(gameLoop);
}

function drawBackground() {
    gameCtx.fillStyle = 'rgba(15, 25, 35, 0.7)';
    gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    
    backgroundOffset = (backgroundOffset + 0.2) % grid;
    gameCtx.strokeStyle = 'rgba(100, 180, 255, 0.05)';
    gameCtx.lineWidth = 0.5;
    
    for (let x = -grid + backgroundOffset; x < gameCanvas.width; x += grid) {
        gameCtx.beginPath();
        gameCtx.moveTo(x, 0);
        gameCtx.lineTo(x, gameCanvas.height);
        gameCtx.stroke();
    }
    
    for (let y = -grid + backgroundOffset; y < gameCanvas.height; y += grid) {
        gameCtx.beginPath();
        gameCtx.moveTo(0, y);
        gameCtx.lineTo(gameCanvas.width, y);
        gameCtx.stroke();
    }
}

function randomFood() {
    food = {
        x: Math.floor(Math.random() * (gameCanvas.width / grid)) * grid,
        y: Math.floor(Math.random() * (gameCanvas.height / grid)) * grid
    };
    
    for (let part of snake) {
        if (part.x === food.x && part.y === food.y) {
            return randomFood();
        }
    }
    
    if (food.x === enemy.x && food.y === enemy.y) {
        return randomFood();
    }
}

function gameOver() {
    gameRunning = false;
    finalScoreText.textContent = score;
    
    if (score > highScore) {
        highScore = score;
        highScoreText.textContent = highScore;
        localStorage.setItem('snakeHighScore', highScore);
    }
    
    gameOverScreen.style.display = "flex";
    cancelAnimationFrame(animationFrameId);
}

function drawFood() {
    gameCtx.shadowColor = 'rgba(255, 0, 0, 0.8)';
    gameCtx.shadowBlur = 15;
    gameCtx.fillStyle = 'rgba(255, 0, 0, 0.3)';
    gameCtx.beginPath();
    gameCtx.arc(food.x + grid/2, food.y + grid/2, grid/2 + 2, 0, Math.PI * 2);
    gameCtx.fill();
    
    gameCtx.shadowColor = 'rgba(255, 0, 0, 0.8)';
    gameCtx.shadowBlur = 10;
    gameCtx.fillStyle = '#f44336';
    gameCtx.beginPath();
    gameCtx.arc(food.x + grid/2, food.y + grid/2, grid/2 - 2, 0, Math.PI * 2);
    gameCtx.fill();
    
    gameCtx.shadowBlur = 0;
    gameCtx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    gameCtx.beginPath();
    gameCtx.arc(food.x + grid/3, food.y + grid/3, grid/6, 0, Math.PI * 2);
    gameCtx.fill();
    
    gameCtx.fillStyle = '#81c784';
    gameCtx.shadowColor = 'rgba(0, 255, 0, 0.5)';
    gameCtx.shadowBlur = 5;
    gameCtx.beginPath();
    gameCtx.moveTo(food.x + grid/2, food.y + 2);
    gameCtx.lineTo(food.x + grid - 2, food.y - 8);
    gameCtx.lineTo(food.x + grid - 8, food.y + 2);
    gameCtx.fill();
    gameCtx.shadowBlur = 0;
    
    gameCtx.strokeStyle = '#8d6e63';
    gameCtx.lineWidth = 2;
    gameCtx.beginPath();
    gameCtx.moveTo(food.x + grid/2, food.y + 2);
    gameCtx.lineTo(food.x + grid/2, food.y - 4);
    gameCtx.stroke();
    
    gameCtx.shadowColor = 'transparent';
    gameCtx.shadowBlur = 0;
}

function drawEnemy() {
    gameCtx.shadowColor = 'rgba(255, 0, 0, 0.8)';
    gameCtx.shadowBlur = 15;
    gameCtx.fillStyle = '#ff4081';
    gameCtx.beginPath();
    gameCtx.roundRect(enemy.x, enemy.y, grid, grid, [5]);
    gameCtx.fill();
    gameCtx.shadowBlur = 0;
    
    gameCtx.fillStyle = 'white';
    gameCtx.beginPath();
    gameCtx.arc(enemy.x + 6, enemy.y + 6, 3, 0, Math.PI * 2);
    gameCtx.fill();
    gameCtx.beginPath();
    gameCtx.arc(enemy.x + grid - 6, enemy.y + 6, 3, 0, Math.PI * 2);
    gameCtx.fill();
    
    gameCtx.fillStyle = 'black';
    gameCtx.beginPath();
    gameCtx.arc(enemy.x + 6 + (enemy.dx/grid), enemy.y + 6 + (enemy.dy/grid), 1.5, 0, Math.PI * 2);
    gameCtx.fill();
    gameCtx.beginPath();
    gameCtx.arc(enemy.x + grid - 6 + (enemy.dx/grid), enemy.y + 6 + (enemy.dy/grid), 1.5, 0, Math.PI * 2);
    gameCtx.fill();
    
    gameCtx.strokeStyle = 'black';
    gameCtx.lineWidth = 2;
    gameCtx.beginPath();
    gameCtx.moveTo(enemy.x + grid/2 - 5, enemy.y + grid - 6);
    gameCtx.lineTo(enemy.x + grid/2 + 5, enemy.y + grid - 6);
    gameCtx.stroke();
}

function drawSnake() {
    let color1, color2;
    switch(currentSkin) {
        case 'blue':
            color1 = '#3366ff';
            color2 = '#0044cc';
            break;
        case 'gold':
            color1 = '#ffcc00';
            color2 = '#ff9900';
            break;
        case 'red':
            color1 = '#ff3333';
            color2 = '#cc0000';
            break;
        default:
            color1 = '#00AA00';
            color2 = '#00FF00';
    }
    
    for (let i = 1; i < snake.length; i++) {
        const part = snake[i];
        
        gameCtx.shadowColor = `rgba(${hexToRgb(color2).r}, ${hexToRgb(color2).g}, ${hexToRgb(color2).b}, 0.5)`;
        gameCtx.shadowBlur = 10;
        gameCtx.fillStyle = i % 2 === 0 ? color1 : color2;
        gameCtx.fillRect(part.x, part.y, grid - 1, grid - 1);
        gameCtx.shadowBlur = 0;
    }
    
    if (snake.length > 0) {
        const head = snake[0];
        
        gameCtx.shadowColor = `rgba(${hexToRgb(color2).r}, ${hexToRgb(color2).g}, ${hexToRgb(color2).b}, 0.8)`;
        gameCtx.shadowBlur = 20;
        gameCtx.fillStyle = color2;
        gameCtx.beginPath();
        
        if (dx > 0) {
            gameCtx.roundRect(head.x, head.y, grid, grid, [0, 10, 10, 0]);
        } else if (dx < 0) {
            gameCtx.roundRect(head.x, head.y, grid, grid, [10, 0, 0, 10]);
        } else if (dy > 0) {
            gameCtx.roundRect(head.x, head.y, grid, grid, [0, 0, 10, 10]);
        } else {
            gameCtx.roundRect(head.x, head.y, grid, grid, [10, 10, 0, 0]);
        }
        
        gameCtx.fill();
        gameCtx.shadowBlur = 0;
        
        gameCtx.fillStyle = 'white';
        let eye1X, eye1Y, eye2X, eye2Y;
        
        if (dx > 0) {
            eye1X = head.x + grid - 6;
            eye1Y = head.y + 6;
            eye2X = head.x + grid - 6;
            eye2Y = head.y + grid - 6;
        } else if (dx < 0) {
            eye1X = head.x + 6;
            eye1Y = head.y + 6;
            eye2X = head.x + 6;
            eye2Y = head.y + grid - 6;
        } else if (dy > 0) {
            eye1X = head.x + 6;
            eye1Y = head.y + grid - 6;
            eye2X = head.x + grid - 6;
            eye2Y = head.y + grid - 6;
        } else {
            eye1X = head.x + 6;
            eye1Y = head.y + 6;
            eye2X = head.x + grid - 6;
            eye2Y = head.y + 6;
        }
        
        gameCtx.beginPath();
        gameCtx.arc(eye1X, eye1Y, 3, 0, Math.PI * 2);
        gameCtx.fill();
        gameCtx.beginPath();
        gameCtx.arc(eye2X, eye2Y, 3, 0, Math.PI * 2);
        gameCtx.fill();
        
        gameCtx.fillStyle = 'black';
        gameCtx.beginPath();
        gameCtx.arc(eye1X + (dx/grid), eye1Y + (dy/grid), 1.5, 0, Math.PI * 2);
        gameCtx.fill();
        gameCtx.beginPath();
        gameCtx.arc(eye2X + (dx/grid), eye2Y + (dy/grid), 1.5, 0, Math.PI * 2);
        gameCtx.fill();
    }
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : {r: 0, g: 0, b: 0};
}

function moveEnemy() {
    const now = performance.now();
    const enemyDelay = difficulty === "normal" ? moveDelay * 2 : moveDelay * 0.8;
    
    if (now - enemy.lastMove < enemyDelay) return;
    
    enemy.lastMove = now;
    enemy.moveCounter++;
    
    const head = snake[0];
    
    if (difficulty === "hard") {
        if (enemy.moveCounter % 3 === 0) {
            const dxToHead = head.x - enemy.x;
            const dyToHead = head.y - enemy.y;
            const nextHeadX = head.x + dx;
            const nextHeadY = head.y + dy;
            
            if ((enemy.x === nextHeadX && Math.abs(enemy.y - nextHeadY) < grid * 4) || 
                (enemy.y === nextHeadY && Math.abs(enemy.x - nextHeadX) < grid * 4)) {
                enemy.dx = (nextHeadX - enemy.x) / grid * grid;
                enemy.dy = (nextHeadY - enemy.y) / grid * grid;
            }
            else if (Math.abs(dxToHead) > Math.abs(dyToHead)) {
                if (dxToHead > 0) enemy.dx = grid;
                else enemy.dx = -grid;
                enemy.dy = 0;
            } else {
                if (dyToHead > 0) enemy.dy = grid;
                else enemy.dy = -grid;
                enemy.dx = 0;
            }
        }
    } else {
        const dxToHead = head.x - enemy.x;
        const dyToHead = head.y - enemy.y;
        
        if (Math.abs(dxToHead) > Math.abs(dyToHead)) {
            if (dxToHead > 0) enemy.dx = grid;
            else enemy.dx = -grid;
            enemy.dy = 0;
        } else {
            if (dyToHead > 0) enemy.dy = grid;
            else enemy.dy = -grid;
            enemy.dx = 0;
        }
    }
    
    enemy.x += enemy.dx;
    enemy.y += enemy.dy;
    
    if (enemy.x < 0) enemy.x = 0;
    if (enemy.y < 0) enemy.y = 0;
    if (enemy.x >= gameCanvas.width) enemy.x = gameCanvas.width - grid;
    if (enemy.y >= gameCanvas.height) enemy.y = gameCanvas.height - grid;
}

function draw() {
    drawBackground();
    drawFood();
    drawSnake();
    drawEnemy();
}

function update() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    
    if (head.x < 0 || head.x >= gameCanvas.width || head.y < 0 || head.y >= gameCanvas.height) {
        return gameOver();
    }
    
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return gameOver();
        }
    }
    
    if (head.x === enemy.x && head.y === enemy.y) {
        return gameOver();
    }
    
    snake.unshift(head);
    
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreText.textContent = score;
        
        if (score % 5 === 0) {
            speedLevel++;
            const speedReduction = difficulty === "normal" ? 8 : 12;
            moveDelay = Math.max(70, moveDelay - speedReduction);
            
            if (speedLevel < 3) {
                speedInfo.textContent = difficulty === "normal" ? "Speed: Normal" : "Speed: Fast";
            } else if (speedLevel < 6) {
                speedInfo.textContent = "Speed: Faster";
            } else {
                speedInfo.textContent = "Speed: Extreme!";
            }
        }
        
        randomFood();
    } else {
        snake.pop();
    }
    
    moveEnemy();
}

function gameLoop(timestamp) {
    if (!gameRunning) return;
    
    const deltaTime = timestamp - lastMoveTime;
    
    if (deltaTime > moveDelay) {
        update();
        lastMoveTime = timestamp - (deltaTime % moveDelay);
    }
    
    draw();
    animationFrameId = requestAnimationFrame(gameLoop);
}

function setupControls() {
    document.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            
            if (e.key === "ArrowUp" && dy === 0) {
                dx = 0;
                dy = -grid;
            } else if (e.key === "ArrowDown" && dy === 0) {
                dx = 0;
                dy = grid;
            } else if (e.key === "ArrowLeft" && dx === 0) {
                dx = -grid;
                dy = 0;
            } else if (e.key === "ArrowRight" && dx === 0) {
                dx = grid;
                dy = 0;
            }
        }
    });
    
    document.getElementById("upBtn").addEventListener("touchstart", (e) => {
        e.preventDefault();
        if (dy === 0) {
            dx = 0;
            dy = -grid;
        }
    });
    
    document.getElementById("downBtn").addEventListener("touchstart", (e) => {
        e.preventDefault();
        if (dy === 0) {
            dx = 0;
            dy = grid;
        }
    });
    
    document.getElementById("leftBtn").addEventListener("touchstart", (e) => {
        e.preventDefault();
        if (dx === 0) {
            dx = -grid;
            dy = 0;
        }
    });
    
    document.getElementById("rightBtn").addEventListener("touchstart", (e) => {
        e.preventDefault();
        if (dx === 0) {
            dx = grid;
            dy = 0;
        }
    });
    
    document.getElementById("upBtn").addEventListener("click", () => {
        if (dy === 0) {
            dx = 0;
            dy = -grid;
        }
    });
    
    document.getElementById("downBtn").addEventListener("click", () => {
        if (dy === 0) {
            dx = 0;
            dy = grid;
        }
    });
    
    document.getElementById("leftBtn").addEventListener("click", () => {
        if (dx === 0) {
            dx = -grid;
            dy = 0;
        }
    });
    
    document.getElementById("rightBtn").addEventListener("click", () => {
        if (dx === 0) {
            dx = grid;
            dy = 0;
        }
    });
    
    restartBtn.addEventListener("click", restartGame);
    exitBtn.addEventListener("click", exitGame);
    
    gameCanvas.addEventListener('click', () => {
        gameCanvas.focus();
    });

    backToMenuBtn.addEventListener('click', () => {
        cancelAnimationFrame(animationFrameId);
        document.getElementById('menu-container').style.display = 'flex';
        document.getElementById('game-container').style.display = 'none';
    });
}

function restartGame() {
    cancelAnimationFrame(animationFrameId);
    initGame(currentSkin, difficulty === "normal" ? "normal" : "sulit");
}

function exitGame() {
    alert("Terima kasih telah bermain!");
    cancelAnimationFrame(animationFrameId);
    document.getElementById('menu-container').style.display = 'flex';
    document.getElementById('game-container').style.display = 'none';
}

function handleResize() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

window.onload = () => {
    setupControls();
    
    initGameParticles();
    updateGameParticles();
    
    window.addEventListener('resize', handleResize);
};