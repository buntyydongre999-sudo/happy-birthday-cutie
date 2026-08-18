/* ================================
   SCREEN SYSTEM
================================ */

function showScreen(number) {

    document
        .querySelectorAll(".screen")
        .forEach(function(screen) {

            screen.classList.remove("active");

        });


    const target =
        document.getElementById(
            "screen" + number
        );


    if (target) {

        target.classList.add("active");

    }

}



/* ================================
   MUSIC
================================ */

const bgMusic =
    document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("musicBtn");


function startMusic() {

    bgMusic
        .play()
        .then(function() {

            musicBtn.textContent = "🔊";

        })
        .catch(function(error) {

            console.log(
                "Music could not start:",
                error
            );

        });

}


function stopMusic() {

    bgMusic.pause();

    musicBtn.textContent = "🎵";

}


musicBtn.addEventListener(
    "click",
    function() {

        if (bgMusic.paused) {

            startMusic();

        } else {

            stopMusic();

        }

    }
);



/* ================================
   ENVELOPE
================================ */

const envelope =
    document.getElementById(
        "envelope"
    );


envelope.addEventListener(
    "click",
    function() {

        envelope.classList.add(
            "opening"
        );


        /*
         * Envelope click is a real
         * user interaction, so browser
         * allows the music to start.
         */

        startMusic();


        setTimeout(
            function() {

                showScreen(2);

            },
            750
        );

    }
);



/* ================================
   BIRTHDAY
================================ */

document
    .getElementById("cardNext")
    .addEventListener(
        "click",
        function() {

            showScreen(3);

        }
    );



/* ================================
   YES
================================ */

document
    .getElementById("yesBtn")
    .addEventListener(
        "click",
        function() {

            showScreen(4);

        }
    );



/* ================================
   NO
================================ */

const noBtn =
    document.getElementById(
        "noBtn"
    );


function moveNoButton() {

    const area =
        document.querySelector(
            ".buttons"
        );


    const maxX =
        Math.max(
            5,
            area.clientWidth -
            noBtn.offsetWidth -
            5
        );


    const maxY =
        Math.max(
            5,
            area.clientHeight -
            noBtn.offsetHeight -
            5
        );


    noBtn.style.position =
        "absolute";


    noBtn.style.left =
        Math.random() * maxX + "px";


    noBtn.style.top =
        Math.random() * maxY + "px";

}


noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);


noBtn.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    },
    {
        passive: false
    }
);


noBtn.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);



/* ================================
   GALLERY
================================ */

const memories = [

    {
        file: "photo1.jpg",

        caption:
        "Somehow, you make everything feel a little more beautiful."
    },


    {
        file: "photo2.jpg",

        caption:
        "My favourite view will always be you."
    },


    {
        file: "photo3.jpg",

        caption:
        "There's something about you that makes every moment feel special. ❤️"
    },


    {
        file: "photo4.jpg",

        caption:
        "If I could choose a little world for us, I'd choose this one. ❤️"
    },


    {
        file: "photo5.jpg",

        caption:
        "Just us, in a little moment I'd never want to forget. ❤️"
    },


    {
        file: "photo6.jpg",

        caption:
        "And this is just the beginning of all the memories we'll make. ✨"
    }

];


let currentMemory = 0;



/* ================================
   GALLERY ELEMENTS
================================ */

const memoryPhoto =
    document.getElementById(
        "memoryPhoto"
    );


const memoryTitle =
    document.getElementById(
        "memoryTitle"
    );


const memorySubtitle =
    document.getElementById(
        "memorySubtitle"
    );


const memoryNumber =
    document.getElementById(
        "memoryNumber"
    );


const memoryCaption =
    document.getElementById(
        "memoryCaption"
    );


const memoryNext =
    document.getElementById(
        "memoryNext"
    );



/* ================================
   SHOW MEMORY
================================ */

function showMemory() {

    const memory =
        memories[currentMemory];


    memoryNumber.textContent =
        currentMemory + 1;


    memoryPhoto.style.opacity =
        "0";


    setTimeout(
        function() {

            memoryPhoto.src =
                memory.file;


            memoryPhoto.onload =
                function() {

                    memoryPhoto.style.opacity =
                        "1";

                };


            memoryTitle.textContent =
                "A Little Piece of You ❤️";


            memorySubtitle.textContent =
                "Because some moments deserve to stay forever. ✨";


            memoryCaption.textContent =
                memory.caption;

        },
        150
    );

}



/* ================================
   OPEN GALLERY
================================ */

document
    .getElementById("finalBtn")
    .addEventListener(
        "click",
        function() {

            currentMemory = 0;

            showScreen(5);

            showMemory();

        }
    );



/* ================================
   NEXT PHOTO
================================ */

memoryNext.addEventListener(
    "click",
    function() {

        currentMemory++;


        if (
            currentMemory >=
            memories.length
        ) {

            currentMemory = 0;

            showScreen(6);

            return;

        }


        showMemory();

    }
);