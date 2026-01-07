const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    document.querySelector("body").style.background = "black";
    btn.style.backgroundColor = "black";
    document.querySelector("img").style.display = "block"; 
    document.documentElement.requestFullscreen();
    document.querySelector("audio").play();
})