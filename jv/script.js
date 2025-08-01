document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-contato");
  const mensagem = document.getElementById("mensagem-sucesso");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const campos = ["nome", "email", "assunto", "mensagem"];
    let preenchido = true;

    campos.forEach(id => {
      const campo = form.elements[id];
      if (!campo || campo.value.trim() === "") {
        preenchido = false;
      }
    });

    if (preenchido) {
      mensagem.classList.remove("oculto");
      form.reset();
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  });
});
