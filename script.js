const messages = {

    1: `
       congratulations ! pehla message mil gya bache ko 
    `,

    2: `
        I hope you know that you
       matter to me more than you realize. 
    `,

    3: `
        even if things aren't the way as it is now 
       i would still want you be to my best friend. 
    `,

    4: `
    Out of all the random people I could
    have met, I'm really glad I met you.


        <br><br>

        
    `
};


function showMessage(number) {

    const messageBox =
        document.getElementById("messageBox");

    const messageContent =
        document.getElementById("messageContent");


    messageContent.innerHTML =
        messages[number];


    messageBox.classList.add("show");

}


function closeMessage() {

    document
        .getElementById("messageBox")
        .classList.remove("show");

}
document.addEventListener(
    "mousemove",
    function(event) {

        const x =
            event.clientX / window.innerWidth;

        const y =
            event.clientY / window.innerHeight;


        const stars =
            document.querySelectorAll(
                ".background-star"
            );


        stars.forEach(function(star, index) {

            const movement =
                (index % 5) + 1;


            star.style.transform =
                `translate(
                    ${x * movement}px,
                    ${y * movement}px
                )`;

        });

    }
);  B
function showMessage(number) {

    const messageBox =
        document.getElementById("messageBox");

    const messageContent =
        document.getElementById("messageContent");

    messageContent.innerHTML =
        messages[number];

    messageBox.classList.add("show");


    // Special star
    if (number === 4) {

        bloomFlowers();

    }

}

function toggleMusic() {

    const song = document.getElementById("song");
    const button = document.getElementById("musicButton");

    if (song.paused) {

        song.play();

        button.innerHTML = "⏸ PAUSE";

    } else {

        song.pause();

        button.innerHTML = "▶ PLAY";

    }

}