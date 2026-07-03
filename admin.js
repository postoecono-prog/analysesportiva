function gerarCodigo(tipo) {
    let codigo = Math.random().toString(36).substring(2, 8).toUpperCase();

    let codigos = JSON.parse(localStorage.getItem("codigos")) || {};

    codigos[codigo] = {
        tipo: tipo, // semanal ou mensal
        usado: false
    };

    localStorage.setItem("codigos", JSON.stringify(codigos));

    alert("Código gerado: " + codigo);
}
