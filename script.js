function showFact() {
    const facts = [
        "Le capybara peut rester sous l'eau jusqu'à 5 minutes !",
        "Ils communiquent avec des petits sifflements.",
        "Ils sont extrêmement sociables.",
        "Ils dorment parfois dans l'eau.",
        "Ils sont considérés comme les animaux les plus chill du monde."
    ];

    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    document.getElementById("fact").textContent = randomFact;
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

/* Animation au scroll */
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    faders.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if(position < window.innerHeight - 100){
            el.classList.add("visible");
        }
    });
});