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

// Approximate the phase from the Moon's and Sun's ecliptic longitudes.
function getMoonPhase(date) {
    const days = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
    const radians = Math.PI / 180;
    const sinDegrees = (angle) => Math.sin(angle * radians);

    const elongation = 297.8502 + 12.19074912 * days;
    const sunAnomaly = 357.5291 + 0.98560028 * days;
    const moonAnomaly = 134.9634 + 13.06499295 * days;
    const moonLatitudeArgument = 93.2721 + 13.22935024 * days;
    const solarCorrection = 1.915 * sinDegrees(sunAnomaly)
        + 0.020 * sinDegrees(2 * sunAnomaly);
    const lunarCorrection = 6.289 * sinDegrees(moonAnomaly)
        + 1.274 * sinDegrees(2 * elongation - moonAnomaly)
        + 0.658 * sinDegrees(2 * elongation)
        + 0.214 * sinDegrees(2 * moonAnomaly)
        - 0.186 * sinDegrees(sunAnomaly)
        - 0.114 * sinDegrees(2 * moonLatitudeArgument);

    const angle = ((elongation + lunarCorrection - solarCorrection) % 360 + 360) % 360;
    const illumination = (1 - Math.cos(angle * radians)) / 2;
    const phases = [
        "New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous",
        "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"
    ];

    return {
        name: phases[Math.round(angle / 45) % phases.length],
        illumination,
        waxing: angle < 180
    };
}

function drawSkyMoon(context, illumination, waxing) {
    const center = 80;
    const radius = 76;
    const litSide = waxing ? 1 : -1;
    const terminator = litSide * radius * (1 - 2 * illumination);
    const curve = 0.55228475;

    context.clearRect(0, 0, 160, 160);
    context.beginPath();
    context.arc(center, center, radius, 0, 2 * Math.PI);
    context.fillStyle = "#253547";
    context.fill();

    // Join the illuminated outer edge to the elliptical shadow line.
    context.beginPath();
    context.arc(center, center, radius, -Math.PI / 2, Math.PI / 2, !waxing);
    context.bezierCurveTo(
        center + curve * terminator, center + radius,
        center + terminator, center + curve * radius,
        center + terminator, center
    );
    context.bezierCurveTo(
        center + terminator, center - curve * radius,
        center + curve * terminator, center - radius,
        center, center - radius
    );
    context.closePath();

    const light = context.createRadialGradient(65, 52, 5, 80, 80, radius);
    light.addColorStop(0, "#f8fcff");
    light.addColorStop(0.62, "#e3edf9");
    light.addColorStop(1, "#b0c5df");
    context.fillStyle = light;
    context.fill();
}

const skyMoon = document.querySelector(".sky-moon");

if (skyMoon) {
    const moonContext = skyMoon.querySelector("canvas").getContext("2d");

    if (moonContext) {
        const phaseName = skyMoon.querySelector("strong");
        const moonStatus = skyMoon.querySelector(".sky-moon-status span");

        function updateSkyMoon() {
            const { name, illumination, waxing } = getMoonPhase(new Date());
            drawSkyMoon(moonContext, illumination, waxing);
            phaseName.textContent = name;
            moonStatus.textContent = `About ${Math.round(illumination * 100)}% illuminated`;
        }

        updateSkyMoon();
        skyMoon.hidden = false;
        setInterval(updateSkyMoon, 60000);
    }
}
