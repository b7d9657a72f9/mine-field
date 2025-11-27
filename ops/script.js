let tiles = document.getElementsByClassName('tile');
let maxHouses = 3;
let maxMines = 6;
let maxEnemies = 8;
let houses = [];
let mines = [];
let enemies = [];
let houseDestroyed = false;
let gameStarted = false;
let turn = 1;

for (let i = 0; i < tiles.length; i++) {
    tiles[i].innerHTML = '✖️';
    tiles[i].setAttribute('style', 'background-color: gainsboro;padding-left: 4px;padding-right: 4px;padding-bottom: 6.5px;padding-top: 6.5px;font-size: 13px;');
    tiles[i].addEventListener('click', () => {
        if (gameStarted === false && tiles[i].innerHTML !== '💣' && tiles[i].innerHTML !== '🏠' && tiles[i].innerHTML !== '🛡️') {
            if (turn === 1) {
                if (houses.length < 3) {
                    tiles[i].innerHTML = '🏠';
                    houses.push(tiles[i].id);
                    maxHouses--;
                    document.getElementById('tool').innerHTML = `Houses: ${maxHouses}`;
                } else if (mines.length < 6) {
                    tiles[i].innerHTML = '💣';
                    mines.push(tiles[i].id);
                    maxMines--;
                    document.getElementById('tool').innerHTML = `Mines: ${maxMines}`;
                }
            } else if (turn === 2 && enemies.length < 8) {
                tiles[i].innerHTML = '🛡️';
                enemies.push(tiles[i].id);
                maxEnemies--;
                document.getElementById('tool').innerHTML = `Enemies: ${maxEnemies}`;
            }
        } else {
            document.getElementById('tool').className = 'nomines';
            setTimeout(() => {
                document.getElementById('tool').className = '';
            }, 1000);
        }
    });
}

function tile(t) {
    return document.getElementById(`t${t}`);
}

function isMine(t) {
    if (tile(t).innerHTML === '💣') {
        return true;
    } else {
        return false;
    }
}

function isHouse(t) {
    if (tile(t).innerHTML === '🏠') {
        return true;
    } else {
        return false;
    }
}

function moveLeft(t, d) {
    let startTile = Number(t);
    console.log(startTile);
    tile(startTile).innerHTML = '🛡️';
    setTimeout(() => {
        tile(startTile).innerHTML = '✖️';
        if (isMine(startTile - 1)) {
            tile(startTile - 1).innerHTML = '💥';
            setTimeout(() => {
                tile(startTile - 1).innerHTML = '✖️';
                enemies--;
                isGameOver(startTile - 1);
            }, Number(d) + 100);
        } else if (isHouse(startTile - 1)) {
            tile(startTile - 1).innerHTML = '🏚️';
            houseDestroyed = true;
            isGameOver();
        } else {
            tile(startTile - 1).innerHTML = '🛡️';
            moveLeft(startTile - 1, Number(d) + 300);
        }
    }, Number(d));
}

function moveRight(t, d) {
    let startTile = Number(t);
    console.log(startTile);
    tile(startTile).innerHTML = '🛡️';
    setTimeout(() => {
        tile(startTile).innerHTML = '✖️';
        if (isMine(startTile + 1)) {
            tile(startTile + 1).innerHTML = '💥';
            setTimeout(() => {
                tile(startTile + 1).innerHTML = '✖️';
                enemies--;
                isGameOver(startTile + 1);
            }, Number(d) + 100);
        } else if (isHouse(startTile + 1)) {
            tile(startTile + 1).innerHTML = '🏚️';
            houseDestroyed = true;
            isGameOver();
        } else {
            tile(startTile + 1).innerHTML = '🛡️';
            moveRight(startTile + 1, Number(d) + 300);
        }
    }, Number(d));
}

function moveUp(t, d) {
    let startTile = Number(t);
    console.log(startTile);
    tile(startTile).innerHTML = '🛡️';
    setTimeout(() => {
        tile(startTile).innerHTML = '✖️';
        if (isMine(startTile - 10)) {
            tile(startTile - 10).innerHTML = '💥';
            setTimeout(() => {
                tile(startTile - 10).innerHTML = '✖️';
                enemies--;
                isGameOver(startTile - 10);
            }, Number(d) + 100);
        } else if (isHouse(startTile - 10)) {
            tile(startTile - 10).innerHTML = '🏚️';
            houseDestroyed = true;
            isGameOver();
        } else {
            tile(startTile - 10).innerHTML = '🛡️';
            moveUp(startTile - 10, Number(d) + 300);
        }
    }, Number(d));
}

async function moveDown(t, d) {
    let startTile = Number(t);
    console.log(startTile);
    tile(startTile).innerHTML = '🛡️';
    setTimeout(() => {
        tile(startTile).innerHTML = '✖️';
        if (isMine(startTile + 10)) {
            tile(startTile + 10).innerHTML = '💥';
            setTimeout(() => {
                tile(startTile + 10).innerHTML = '✖️';
                enemies.splice(0, 1);
                isGameOver(startTile + 10);
            }, Number(d) + 100);
        } else if (isHouse(startTile + 10)) {
            tile(startTile + 10).innerHTML = '🏚️';
            houseDestroyed = true;
            isGameOver();
        } else {
            tile(startTile + 10).innerHTML = '🛡️';
            moveDown(startTile + 10, Number(d) + 300);
        }
    }, Number(d));
}

function setMines(m) {
    mines = Number(m);
}

function setEnemies(e) {
    enemies = Number(e);
}

function isGameOver() {
    let message = document.getElementById('message');

    if (enemies.length === 0) {
        setTimeout(() => {
            message.style.display = 'grid';
            message.innerHTML = '<h1 id="status">Player 1 wins!</h1><p>Player 1 has defeated all of player 2\'s soldiers!<hr><button onclick="location.reload();">Replay 🔄️</button></p>';
        }, 500);
    }

    if (houseDestroyed === true) {
        setTimeout(() => {
            message.style.display = 'grid';
            message.innerHTML = '<h1 id="status">Player 2 wins!</h1><p>Player 2 destroyed one of player 1\'s bases!<hr><button onclick="location.reload();">Replay 🔄️</button></p>';
        }, 500);
    }
}

document.getElementById('start').addEventListener('click', () => {
    if (turn === 1) {
        for (let a = 0; a < houses.length; a++) {
            tile(houses[a].replace('t', '')).innerHTML = '✖️';
        }
        for (let b = 0; b < enemies.length; b++) {
            tile(enemies[b].replace('t', '')).innerHTML = '✖️';
        }
        for (let c = 0; c < mines.length; c++) {
            tile(mines[c].replace('t', '')).innerHTML = '✖️';
        }

        turn = 2;
        document.getElementById('turn').innerHTML = 'Turn: Player 2';
    } else if (turn === 2) {
        document.getElementById('start').style.display = 'none';
        gameStarted = true;
        for (let a = 0; a < houses.length; a++) {
            tile(houses[a].replace('t', '')).innerHTML = '🏠';
        }
        for (let c = 0; c < mines.length; c++) {
            tile(mines[c].replace('t', '')).innerHTML = '💣';
        }
        for (let i = 0; i < enemies.length; i++) {
            moveDown(enemies[i].replace('t', ''), 300);
        }
    }
});

/*
    🏠
    🏚️
    🛡️
    💣
    💥

    ✖️
*/