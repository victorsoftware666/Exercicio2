const botao = document.getElementById("btnCalcular");

botao.addEventListener("click", function () {
    const v1 = Number(document.getElementById("valor1").value);
    const v2 = Number(document.getElementById("valor2").value);

    const resultado = v1 + v2;

    alert("Resultado: " + resultado);
});
