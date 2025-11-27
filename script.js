let tiles = document.getElementsByClassName('tile');
let mines = 0;
let enemies = 0;
let houseDestroyed = false;
let gameStarted = false;

for (let i = 0; i < tiles.length; i++) {
    tiles[i].innerHTML = '✖️';
    tiles[i].setAttribute('style', 'background-color: gainsboro;padding-left: 4px;padding-right: 4px;padding-bottom: 6.5px;padding-top: 6.5px;font-size: 13px;');
    tiles[i].addEventListener('click', () => {
        if (mines > 0 && gameStarted == false && tiles[i].innerHTML != '💣') {
            tiles[i].innerHTML = '💣';
            mines--;
            document.getElementById('mines').innerHTML = `Mines: ${mines}`;
        } else {
            document.getElementById('mines').className = 'nomines';
            setTimeout(() => {
                document.getElementById('mines').className = '';
            }, 1000);
        }
    });
}

function tile(t) {
    return document.getElementById(`t${t}`);
}

function isMine(t) {
    if (tile(t).innerHTML == '💣') {
        return true;
    } else {
        return false;
    }
}

function isHouse(t) {
    if (tile(t).innerHTML == '🏠') {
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

function moveDown(t, d) {
    let startTile = Number(t);
    console.log(startTile);
    tile(startTile).innerHTML = '🛡️';
    setTimeout(() => {
        tile(startTile).innerHTML = '✖️';
        if (isMine(startTile + 10)) {
            tile(startTile + 10).innerHTML = '💥';
            setTimeout(() => {
                tile(startTile + 10).innerHTML = '✖️';
                enemies--;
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

    if (enemies == 0 && location.href.includes('/levels/')) {
        setTimeout(() => {
            message.style.display = 'grid';
            message.innerHTML = '<h1 id="status">You win!</h1><p>You have defeated all the enemies!<hr><button onclick="nextLevel()">Next level ➡️</button></p>';
        }, 500);
    }

    if (houseDestroyed == true) {
        setTimeout(() => {
            message.style.display = 'grid';
            message.innerHTML = '<h1 id="status">You lost...</h1><p>The enemies have destroyed all your base!<hr><button onclick="location.reload();">Retry 🔄️</button></p>';
        }, 500);
    }


    if (enemies == 0 && location.href.includes('custom.html')) {
        setTimeout(() => {
            message.style.display = 'grid';
            message.innerHTML = '<h1 id="status">You win!</h1><p>You have defeated all the enemies!<hr><button onclick="location.replace(\'./index.html\');">Exit ⤵️</button><hr><button onclick="saveLevel();">Save level</button></p>';
        }, 500);
    }
}

function nextLevel() {
    localStorage.setItem('MF-level', Number(localStorage.getItem('MF-level')) + 1);
    location.replace(`./${localStorage.getItem('MF-level')}.html`);
}

function saveLevel() {
    localStorage.setItem('MF-save', location.search);
    location.replace('./index.html');
}

/*
    🏠
    🏚️
    🛡️
    💣
    💥

    ✖️
*/