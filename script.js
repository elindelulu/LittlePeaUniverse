let night = false;

function changeColor() {
    if (night === false) {
        document.body.style.backgroundColor = "#0c001f";
        night = true;
    } else {
        document.body.style.backgroundColor = "#3596cb";
        night = false; 


    }
}