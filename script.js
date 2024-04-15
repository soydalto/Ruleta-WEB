// - VARIABLES
const ruleta = document.querySelector(".ruleta");
const dinero = document.querySelector(".dinero");

let cantidadDinero = 50;
let girando = false;

const recompensa = document.querySelector(".recompensa");
const recompensaTexto = document.querySelector(".recompensa__texto");

// - FUNCIONES
function girar() {
    if (girando) return;

    if (cantidadDinero >= 20) {
        girando = true;
        ruleta.style.cursor = "auto";
        let deg = parseInt(Math.random() * 360);
        darPuntos(-20);
        calcular(deg);
    }
    else {
        alert("no te queda suficiente dinero");
    }
}
function darPuntos(puntos) {
    cantidadDinero += puntos;
    dinero.textContent = cantidadDinero;
}

function mostrarRecompensa(puntos, msg) {
    darPuntos(puntos);
    recompensaTexto.textContent = msg;
    recompensa.classList.remove("hidden");
    setTimeout(() => {
        recompensa.classList.add("hidden");
    }, 4000);
}

function calcular(deg) {
    const actualRotation = ruleta.style.transform.match(/\((-?\d+)deg\)/)[1];
    const sentido = actualRotation > 0 ? -1 : 1;

    ruleta.style.transform = `rotate(${deg + 360 * 5 * sentido}deg)`;
    setTimeout(() => {
        if (deg >= 0 && deg <= 45) mostrarRecompensa(500, "Que ojete, 500 dolares!");
        else if (deg > 45 && deg <= 90) mostrarRecompensa(20, "Recuperaste pa, 20 dolares!");
        else if (deg > 90 && deg <= 135) mostrarRecompensa(5, "Ganaste 5 dolares, mejor dedicate a otra cosa");
        else if (deg > 135 && deg <= 180) mostrarRecompensa(50, "Opa, 50 verdes!");
        else if (deg > 180 && deg <= 225) mostrarRecompensa(100, "Mira vos che, te llevaste 100 dolares!");
        else if (deg > 225 && deg <= 270) mostrarRecompensa(0, "No ganaste nada, JAJA");
        else if (deg > 270 && deg <= 315) mostrarRecompensa(70, "Lindaaa, 70 dolarucos!");
        else if (deg > 315 && deg <= 360) mostrarRecompensa(10, "Mmmmm, yo que vos me dedico a otra cosa, 10 dolares nomas");
        girando = false;
        ruleta.style.cursor = "pointer";
    }, 5000);
}

// - EVENT LISTENERS

ruleta.addEventListener("click", girar);

// - OTROS

window.onload = () => {
    ruleta.style.transform = `rotate(0deg)`; // Sin esto al calcular el "actualRotation" en la función "calcular" daría error
}