function flor() {
    let f1 = "flor1.png";
    let f2 = "flor2.png";
    let f3 = "flor3.png";
    let f4 = "flor4.png";

    let flores = [f1, f2, f3, f4];

    let indice = Math.floor(Math.random() * flores.length);
    let florAleatoria = flores[indice];

    let img = document.createElement("img");

    img.src = florAleatoria;

    img.style.position = "absolute";
    img.style.width = "100px";

    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 100);

    img.style.left = x + "px";
    img.style.top = y + "px";

    document.body.appendChild(img);
}