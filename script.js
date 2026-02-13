/* === ОТКРЫТИЕ ОТКРЫТКИ === */
const envelope = document.getElementById("envelope");
const cover = document.querySelector(".cover");
const card = document.querySelector(".card");

cover.addEventListener("click", () => {
    cover.style.display = "none";
    card.style.display = "block";
});

/* === СЕРДЕЧКИ === */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const hearts = ["💖", "💗", "💓", "💞", "💘"];
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 30) + "px";
    heart.style.animationDuration = (4 + Math.random() * 6) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 250);

/* === POPUP === */
function showLove() {
    document.getElementById("popup").style.display = "flex";
}

function closeLove() {
    document.getElementById("popup").style.display = "none";
}

function openMusic() {
    document.getElementById("musicPopup").style.display = "flex";
}

function closeMusic() {
    document.getElementById("musicPopup").style.display = "none";
}