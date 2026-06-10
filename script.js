const botao = document.getElementById("btnMensagem");

botao.addEventListener("click", () => {
    alert(
        "A sustentabilidade no agronegocio garante produtividade, preservacao ambiental e desenvolvimento para as futuras geracoes."
    );
});

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nome = document.getElementById("nome").value;
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
    formulario.reset();
});