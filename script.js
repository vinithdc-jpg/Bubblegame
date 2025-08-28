var timer = 60;
var hitrn = 0;
var scrorern = 0;

function Increasescore() {
    scrorern += 10;
    document.getElementById('scoreval').textContent = scrorern;
}

function bubbles() {
    var clutter = ""
    for (var i = 0; i < 161; i++) {
        var rn = Math.floor(Math.random() * 10)
        clutter += `<div class="point">${rn}</div>`
    }
    document.querySelector('.contaict').innerHTML = clutter
}

function strtimer() {
    var timerover = setInterval(() => {
        if (timer > 0) {
            timer--;
            document.getElementById('timerval').textContent = timer;
        }
        else {
            clearInterval(timer)
            document.querySelector('.contaict').innerHTML = `<h1>Game Over</h1>`;
        }
    }, 1000);
}

function hit() {
    hitrn = Math.floor(Math.random() * 10)
    document.getElementById('hitval').textContent = hitrn;
}

document.querySelector('.contaict').addEventListener("click", function (deatils) {
    cliked = Number(deatils.target.textContent)
    if(hitrn === cliked){
        Increasescore()
        bubbles()
        hit()
    }
});

bubbles()
strtimer()
hit()
