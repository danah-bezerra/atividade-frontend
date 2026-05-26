const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const dados = new FormData(formulario);

    const nome = dados.get("nome");
    const email = dados.get("email");
    const curso = dados.get("curso");

    if(nome === "" || email === "" || curso === ""){

        resultado.innerHTML = `
            <p class="erro">
                Preencha todos os campos!
            </p>
        `;

        return;
    }

    resultado.innerHTML = `
        <div class="card">

            <h2>Dados Enviados</h2>

            <p><strong>Nome:</strong> ${nome}</p>

            <p><strong>E-mail:</strong> ${email}</p>

            <p><strong>Curso:</strong> ${curso}</p>

        </div>
    `;

});