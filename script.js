document.getElementById("menu-icon").addEventListener("click", function () {
  const menu = document.getElementById("menu");
  menu.classList.toggle("hidden");
});

document
  .getElementById("calculadora-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const ope1 = parseFloat(document.getElementById("txt_operador1").value);
    const ope2 = parseFloat(document.getElementById("txt_operador2").value);

    const operacion = document.getElementById("sel_operacion").value;
    let calculo = 0.0;
    if (operacion == "+") {
      calculo = ope1 + ope2;
    } else if (operacion == "-") {
      calculo = ope1 - ope2;
    } else if (operacion == "*") {
      calculo = ope1 * ope2;
    } else if (operacion == "/") {
      if (ope2 != 0) calculo = ope1 / ope2;
    }

    document.getElementById("lb_resultado").textContent =
      "Resultado: " + calculo;
  });



  function fibonacciIterativo(n) {
      if (n < 0) return "No válido";
      if (n === 0) return 0;
      if (n === 1) return 1;

      let a = 0, b = 1, temp;
      for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
      }
      return b;
    }

    function calcularFibonacci() {
      let num = parseInt(document.getElementById("numero").value);
      let resultado = fibonacciIterativo(num);
      document.getElementById("resultado").innerText = "Resultado: " + resultado;
    }

  