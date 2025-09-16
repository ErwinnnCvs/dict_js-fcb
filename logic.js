let board;
let score = 0;

let rows = 4;
let columns = 4;

function setGame(){
    board = [
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
    ]
    for (let r = 0; r < rows; r++){
        for (let c = 0; c < columns; c++){
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            let num = board[r][c];
            updateTile(tile, num);
            document.getElementById("board").appendChild(tile);
        }
    }
    setTwo();
    setTwo();
}

function updateTile(tile, num){
    tile.innerText = "";
    tile.classList.value = "";
    tile.classList.add("tile");
    if(num>0){
        tile.innerText = num.toString();
        if(num <= 4096){
            tile.classList.add("x"+num.toString());
        }else{
            tile.classList.add("x8192");
        }
    }
}

window.onload = function(){
    setGame();
    document.getElementById("score").innerText = score;
}

function handleSlide(event){
    if(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.code)){
        event.preventDefault();
        if(event.code == "ArrowLeft" && canMoveLeft()){
            slideLeft();
            setTwo();
        }else if(event.code == "ArrowRight" && canMoveRight()){
            slideRight();
            setTwo();
        }else if(event.code == "ArrowUp" && canMoveUp()){
            slideUp();
            setTwo();
        }else if(event.code == "ArrowDown" && canMoveDown()){
            slideDown();
            setTwo();
        }
        document.getElementById("score").innerText = score;
        setTimeout(()=>{
            if(hasLost()){
                alert("Game Over: You have lost the game. Game will restart")
                restartGame();
                alert("Click any arrow key to restart");
            }else{
                checkWin();
            }
        },100)
    }
}
document.addEventListener("keydown", handleSlide);

function slideLeft(){
    for(let r = 0; r < rows; r++){
        let row = board[r];
        let originalRow = row.slice();
        row = slide(row);
        board[r] = row;
        for(let c = 0; c < columns; c++){
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            if(originalRow[c] != num && num != 0){
                tile.style.animation = "slide-from-right 0.3s";
                setTimeout(() => {
                    tile.style.animation = "";
                }, 300);
            }
            updateTile(tile, num);
        }
    }
}

function slideRight(){
    for(let r = 0; r < rows; r++){
        let row = board[r];
        let originalRow = row.slice();
        row.reverse();
        row = slide(row);
        board[r] = row.reverse();
        for(let c = 0; c < columns; c++){
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            if(originalRow[c] != num && num != 0){
                tile.style.animation = "slide-from-left 0.3s";
                setTimeout(() => {
                    tile.style.animation = "";
                }, 300);
            }
            updateTile(tile, num);
        }
    }
}

function slideUp(){
    for(let c = 0; c < columns; c++){
        let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
        let originalCol = col.slice();
        col = slide(col);
        for(let r = 0; r < rows; r++){
            board[r][c] = col[r];
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            if(originalCol[r] != num && num != 0){
                tile.style.animation = "slide-from-bottom 0.3s";
                setTimeout(() => {
                    tile.style.animation = "";
                }, 300);
            }
            updateTile(tile, num);
        }
    }
}

function slideDown(){
    for(let c = 0; c < columns; c++){
        let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
        let originalCol = col.slice();
        col.reverse();
        col = slide(col);
        col.reverse();
        for(let r = 0; r < rows; r++){
            board[r][c] = col[r];
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            if(originalCol[r] != num && num != 0){
                tile.style.animation = "slide-from-top 0.3s";
                setTimeout(() => {
                    tile.style.animation = "";
                }, 300);
            }
            updateTile(tile, num);
        }
    }
}

function filterZero(row){
    return row.filter(num => num != 0);
}

function slide(row){
    row = filterZero(row);
    for(let i = 0; i < row.length - 1; i++){
        if(row[i] == row[i+1]){
            row[i] *= 2;
            row[i+1] = 0;
            score += row[i];
        }
    }
    row = filterZero(row);
    while(row.length < columns){
        row.push(0);
    }
    return row;
}

function hasEmptyTile(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] == 0){
                return true;
            }
        }
    }
    return false;
}

function setTwo(){
    if(!hasEmptyTile()){
        return;
    }
    let found = false;
    while(!found){
        let r = Math.floor(Math.random() * rows);
        let c = Math.floor(Math.random() * columns);
        if(board[r][c] == 0){
            board[r][c] = 2;
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            tile.innerText = "2";
            tile.classList.add("x2");
            found = true;
        }
    }
}

function canMoveLeft(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] !== 0){
                if(c > 0 && (board[r][c-1] === 0 || board[r][c-1] === board[r][c])){
                    return true;
                }
            }
        }
    }
    return false;
}

function canMoveRight(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] !== 0){
                if(c < columns - 1 && (board[r][c+1] === 0 || board[r][c+1] === board[r][c])){
                    return true;
                }
            }
        }
    }
    return false;
}

function canMoveUp(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] !== 0){
                if(r > 0 && (board[r-1][c] === 0 || board[r-1][c] === board[r][c])){
                    return true;
                }
            }
        }
    }
    return false;
}

function canMoveDown(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] !== 0){
                if(r < rows - 1 && (board[r+1][c] === 0 || board[r+1][c] === board[r][c])){
                    return true;
                }
            }
        }
    }
    return false;
}

function hasLost(){
    return !hasEmptyTile() && !canMoveLeft() && !canMoveRight() && !canMoveUp() && !canMoveDown();
}

function checkWin(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] === 2048){
                alert("You Win!");
                return true;
            }
        }
    }
    return false;
}

function restartGame(){
    board = [
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0]
    ];
    score = 0;
    document.getElementById("score").innerText = score;
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            updateTile(tile, 0);
        }
    }
    setTwo();
    setTwo();
}