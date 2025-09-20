const boxes = [
    a1 = document.querySelector('.a1'),
    a2 = document.querySelector('.a2'),
    a3 = document.querySelector('.a3'),
    b1 = document.querySelector('.b1'),
    b2 = document.querySelector('.b2'),
    b3 = document.querySelector('.b3'),
    c1 = document.querySelector('.c1'),
    c2 = document.querySelector('.c2'),
    c3 = document.querySelector('.c3')
]
const player = document.querySelector('.player');
const playerTurn = document.querySelector('.playerTurn');
const txtTurn = document.querySelector('.txtTurn');
let turn = 0;
let turnCounter = 0;
let redWinCount = 0;
let blueWinCount = 0;
const restart = document.querySelector('.btn-restart');
const clearScore = document.querySelector('.btn-clear-score');
let Xscore = document.querySelector('.redScore');
let Oscore = document.querySelector('.blueScore');
let running = true;

document.addEventListener('click', (e) => {
    if(e.target.classList.contains('box')) {
        putSymbol(e.target);
    }
});

function putSymbol(box) {
    if(turn === 0 && box.innerHTML === '' && running) {
        box.innerHTML = '✖';
        box.classList.add('X');
        box.classList.add('red');
        turn = 1;
        player.innerHTML = '○';
        player.classList.remove('red')
        player.classList.add('blue')
        turnCounter++;
        winCheck();
    }

    if(turn === 1 && box.innerHTML === '' && running) {
        box.innerHTML = '◯';
        box.classList.add('O');
        box.classList.add('blue');
        turn = 0;
        player.innerHTML = '✖';
        player.classList.remove('blue')
        player.classList.add('red')
        turnCounter++;
        winCheck();
    }
};

function winCheck() {
    if (running) {
        if (boxes[0].innerHTML === '✖' && boxes[1].innerHTML === '✖' && boxes[2].innerHTML === '✖') win('red');
        else if (boxes[3].innerHTML === '✖' && boxes[4].innerHTML === '✖' && boxes[5].innerHTML === '✖') win('red');
        else if (boxes[6].innerHTML === '✖' && boxes[7].innerHTML === '✖' && boxes[8].innerHTML === '✖') win('red');
        
        else if (boxes[0].innerHTML === '✖' && boxes[3].innerHTML === '✖' && boxes[6].innerHTML === '✖') win('red');
        else if (boxes[1].innerHTML === '✖' && boxes[4].innerHTML === '✖' && boxes[7].innerHTML === '✖') win('red');
        else if (boxes[2].innerHTML === '✖' && boxes[5].innerHTML === '✖' && boxes[8].innerHTML === '✖') win('red');
        
        else if (boxes[0].innerHTML === '✖' && boxes[4].innerHTML === '✖' && boxes[8].innerHTML === '✖') win('red');
        else if (boxes[2].innerHTML === '✖' && boxes[4].innerHTML === '✖' && boxes[6].innerHTML === '✖') win('red');

        else if (boxes[0].innerHTML === '◯' && boxes[1].innerHTML === '◯' && boxes[2].innerHTML === '◯') win('blue');
        else if (boxes[3].innerHTML === '◯' && boxes[4].innerHTML === '◯' && boxes[5].innerHTML === '◯') win('blue');
        else if (boxes[6].innerHTML === '◯' && boxes[7].innerHTML === '◯' && boxes[8].innerHTML === '◯') win('blue');
        
        else if (boxes[0].innerHTML === '◯' && boxes[3].innerHTML === '◯' && boxes[6].innerHTML === '◯') win('blue');
        else if (boxes[1].innerHTML === '◯' && boxes[4].innerHTML === '◯' && boxes[7].innerHTML === '◯') win('blue');
        else if (boxes[2].innerHTML === '◯' && boxes[5].innerHTML === '◯' && boxes[8].innerHTML === '◯') win('blue');
        
        else if (boxes[0].innerHTML === '◯' && boxes[4].innerHTML === '◯' && boxes[8].innerHTML === '◯') win('blue');
        else if (boxes[2].innerHTML === '◯' && boxes[4].innerHTML === '◯' && boxes[6].innerHTML === '◯') win('blue');

        else if (boxes.every(box => box.innerHTML !== '')) {
            win('draw');
        }
    }
}

function win (winner) {
    if (winner === 'red') {
        player.innerHTML = '✖ win!';
        player.classList.remove('blue');
        player.classList.add('red');
        txtTurn.innerText = '';
        redWinCount++;
        Xscore.innerHTML = redWinCount;
        running = false;
    };

    if (winner === 'blue') {
        player.innerHTML = '○ win!';
        player.classList.remove('red');
        player.classList.add('blue');
        txtTurn.innerText = '';
        blueWinCount ++;
        Oscore.innerHTML = blueWinCount;
        running = false;
    };

    if (winner === 'draw') {
        player.innerHTML = 'Draw!';
        player.classList.remove('red');
        player.classList.remove('blue');
        txtTurn.innerText = '';
        running = false;
    };
}

restart.addEventListener('click', (e) => {
    e.preventDefault();
    for(let i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML = '';    
        boxes[i].classList.remove('blue');
        boxes[i].classList.remove('red');    
        boxes[i].classList.remove('O');    
        boxes[i].classList.remove('X');    
        player.innerHTML = '✖';
        player.classList.remove('blue');
        player.classList.add('red');
        txtTurn.innerText = 'Turn:';
        turnCounter = 0;
        turn = 0;
        running = true;
    }
});

clearScore.addEventListener('click', (e) => {
    e.preventDefault();
    redWinCount = 0;
    Xscore.innerHTML = redWinCount;
    blueWinCount = 0;
    Oscore.innerHTML = blueWinCount;
})