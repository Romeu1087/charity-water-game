const bucket = document.getElementById("bucket");
const drop = document.getElementById("drop");

let position = 320;
let dropTop = 0;
let timeLeft = 30;

// Move bucket
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowLeft") {
        position -= 20;
    }

    if (event.key === "ArrowRight") {
        position += 20;
    }

    if (position < 0) {
        position = 0;
    }

    if (position > 620) {
        position = 620;
    }

    bucket.style.left = position + "px";

});

// Make water drop fall
setInterval(function() {

    dropTop += 5;
    drop.style.top = dropTop + "px";

    // When the drop reaches the bottom
    if (dropTop > 360) {

        let dropLeft = parseInt(drop.style.left) || 300;

        // Check if bucket catches the drop
        if (
            dropLeft > position - 40 &&
            dropLeft < position + 40
        ) {

            let score = document.getElementById("score");
            score.innerHTML = Number(score.innerHTML) + 1;

        }

        // Reset drop to top
        dropTop = 0;

        // Random new position
        let randomX = Math.floor(Math.random() * 620);
        drop.style.left = randomX + "px";
    }

}, 50);
setInterval(function () {

    timeLeft--;

    document.getElementById("timer").innerHTML = timeLeft;

    if (timeLeft <= 0) {

        let finalScore = document.getElementById("score").innerHTML;

document.getElementById("finalScore").innerHTML = finalScore;

document.getElementById("gameOver").style.display = "block";

document.getElementById("gameArea").style.display = "none";

clearInterval(this);

    }

},1000);