//1. grab the objects from the page
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

//2. rememebre where the glass is (x and y)
let x = 0;
let y = 0;

//3. whena key is pressed...
document.onkeydown = function (event) {
    //a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    //b. update change x and y
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;

    //c. update: dont let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    //d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    //e. check
    stage.className = "stage";

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
            stage.classList.remove("open-" + candy.id);
        }
    }
    
}