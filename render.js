const canvas = document.getElementById("canvas");
const gameStorage = "__stream_game_level"

let size = 4;
let puzzle = null;
let puzzleArray = null;
let selected = null;
let state = "init";
let IMG = null;

function utils(elem, cm) {
    const container = document.createElement("div");
    container.classList.add("container");
    container.style.display = "grid";
    container.style.gridTemplateRows = `repeat(${size} , 100px)`
    container.style.gridTemplateColumns = `repeat(${size} , 100px)`
    container.style.gap = `1px`


    elem.forEach((c, i) => {
        const cell = document.createElement("div");
        const value = elem[i] - 1;
        const row = Math.floor(value / size);
        const col = value % size;
        cell.style.backgroundImage = `url(${IMG})`;
        cell.style.backgroundSize = `${size * 100}px ${size * 100}px`;
        cell.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
        cell.style.backgroundRepeat = "no-repeat";
        cell.classList.add("row-col");
        cell.dataset.in = i;
        cell.addEventListener("click", (e) => handleCellClick(e))
        container.appendChild(cell);
    })
    return container;
}
function getDifficulty(level) {
    if (level <= 10) return 3;
    if (level <= 20) return 4;
    if (level <= 30) return 5;
    if (level <= 50) return 6;

    return 7;
}
function renderWin() {
    canvas.innerHTML = "";
    const message = document.createElement("div");
    message.innerHTML = `<div class='message'>You Win!</div><div class="level">Level : ${getLevel()}</div><div><img src=${IMG}></div> <div><button onclick='changeState("start" , true)'>Next Puzzle</button></div>`;
    canvas.appendChild(message);
}
function initial() {
    state = "init"
    canvas.innerHTML = "";
    const message = document.createElement("div");
    message.innerHTML = `<div class='message'>Puzzle Maze Game</div><div class="level">Level : ${getLevel()}</div> <div><button onclick='changeState("start")'>Play</button></div>`;
    canvas.appendChild(message);
}
function getImageByLevel() {
    const level = getLevel() || 1;
    return `https://picsum.photos/seed/${level}/300`;
}
function changeState(s, newGame) {
    if (newGame) {
        puzzle = create_grid(size);
        puzzleArray = puzzle.grid.flat();
        return start();
    }
    state = s;
    init();
}
function preloadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;

        img.onload = () => resolve(src);
        img.onerror = reject;
    });
}
function handleCellClick(e) {
    const cell = e.target;
    if (!selected) {
        selected = cell;
        e.target.classList.toggle("active");
    } else {
        const cells = document.querySelectorAll(".row-col");
        const prevSelect = Number(selected.dataset.in);
        const nowSelect = Number(cell.dataset.in);
        const tempHold = puzzleArray[prevSelect]
        puzzleArray[prevSelect] = puzzleArray[nowSelect];
        puzzleArray[nowSelect] = tempHold;
        update();
        selected.classList.remove('active');
        selected = null;
    }
    checkWin();
}
function checkWin() {
    for (let i = 0; i < puzzleArray.length; i++) {
        if (puzzle.solution[i] !== puzzleArray[i]) {
            return;
        }
    }
    updateLevel();
    return renderWin();
}
function update() {
    const cells = document.querySelectorAll(".row-col");

    cells.forEach(cell => {
        const index = Number(cell.dataset.in);
        const value = puzzleArray[index] - 1;

        const row = Math.floor(value / size);
        const col = value % size;

        cell.style.backgroundPosition = `-${col * 100}px -${row * 100}px`;
    });
}
async function start() {
    state = "loading";
    init();
    const level = Number(getLevel()) || 1;
    const gridSize = resolveGrid(level);

    size = gridSize;

    try {
        puzzle = create_grid(size);
        puzzleArray = puzzle.grid.flat();

        const imgUrl = getImageByLevel();
        await preloadImage(imgUrl);
        IMG = imgUrl;
        state = "start";

        canvas.innerHTML = "";
        const cm = `Level ${level} ${gridSize > 3 ? "Hard(Special Level)" : "EASY"}`
        const customMessage = document.createElement("div");
        customMessage.classList.add("puzzle_meta");
        customMessage.innerText = cm;

        const render = utils(puzzleArray);
        canvas.appendChild(customMessage);
        canvas.appendChild(render);

    } catch (err) {
        console.error("Image load failed", err);
    }
}
function load() {
    canvas.innerHTML = "";
    const message = document.createElement("div");
    message.innerHTML = `<div class='message'>loading...</div>`;
    canvas.appendChild(message);
}
function init() {
    switch (state) {
        case "init": initial(); break;
        case "start": start(); break;
        case "loading": load(); break;
        default: initial();
    }
}

function updateLevel() {
    const prevlevel = localStorage.getItem(gameStorage);
    if (!prevlevel) {
        localStorage.setItem(gameStorage, 1);
        return;
    }
    const level = Number(prevlevel) + 1;
    localStorage.setItem(gameStorage, level);
}
function getLevel() {
    const prevlevel = localStorage.getItem(gameStorage);
    if (!prevlevel) return 1;
    return prevlevel

}
function getSpecialGrid(level) {
    if (level % 7 === 0) {
        const special = [2, 3, 4, 6];
        return special[Math.floor(Math.random() * special.length)];
    }

    return null;
}
function resolveGrid(level) {
    const special = getSpecialGrid(level);

    if (special) {
        return special;
    }

    return getDifficulty(level);
}

init();