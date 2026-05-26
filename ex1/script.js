let valor = 0;

const contador = document.getElementById("contador");

const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");
const resetar = document.getElementById("resetar");

incrementar.addEventListener("click", function() {
    valor++;

    contador.textContent = valor;
});

decrementar.addEventListener("click", function() {
    valor--;

    contador.textContent = valor;
});

resetar.addEventListener("click", function() {
    valor = 0;

    contador.textContent = valor;
});