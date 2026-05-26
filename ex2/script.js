let segundos = 0;
let minutos = 0;
let horas = 0;

let intervalo;

const cronometro = document.getElementById("cronometro");

function atualizarCronometro(){

    segundos++;

    if(segundos == 60){
        segundos = 0;
        minutos++;
    }

    if(minutos == 60){
        minutos = 0;
        horas++;
    }

    let formatoHoras = horas < 10 ? "0" + horas : horas;
    let formatoMinutos = minutos < 10 ? "0" + minutos : minutos;
    let formatoSegundos = segundos < 10 ? "0" + segundos : segundos;

    cronometro.textContent =
        formatoHoras + ":" +
        formatoMinutos + ":" +
        formatoSegundos;
}

document.getElementById("iniciar")
.addEventListener("click", function(){

    clearInterval(intervalo);

    intervalo = setInterval(atualizarCronometro, 1000);
});

document.getElementById("pausar")
.addEventListener("click", function(){

    clearInterval(intervalo);
});

document.getElementById("resetar")
.addEventListener("click", function(){

    clearInterval(intervalo);

    segundos = 0;
    minutos = 0;
    horas = 0;

    cronometro.textContent = "00:00:00";
});