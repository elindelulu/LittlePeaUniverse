let night = false;

function changeColor() {
    if (night === false) {
        document.body.style.backgroundColor = "#0c001f";
        night = true;
    } else {
        document.body.style.backgroundColor = "#3596cb";
        night = false; 


    }
}// Magical cursor trail

let lastSparkle = 0;

document.addEventListener("mousemove", (event) => {

    if (Date.now() - lastSparkle < 60) return;
    lastSparkle = Date.now();

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = "✴";

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);

});
// Animated snowfall

function createSnowflake() {

    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";

    snowflake.style.left = Math.random() * 100 + "vw";

    const shapes = ["❄", "❅", "❆", "·"];

snowflake.textContent =
    shapes[Math.floor(Math.random() * shapes.length)];

snowflake.style.fontSize =
    Math.random() * 12 + 5 + "px";
    
    snowflake.style.animationDuration =
        Math.random() * 8 + 7 + "s";

    snowflake.style.opacity = Math.random() * 0.6 + 0.2;

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 15000);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(createSnowflake, 300);
}