document.getElementById("audit-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Obtener los valores de los campos
    const totalBill = parseFloat(document.getElementById("total-bill").value);
    const servicesRendered = parseFloat(document.getElementById("services-rendered").value);
    const patientPayment = parseFloat(document.getElementById("patient-payment").value);

    // Validación básica
    if (isNaN(totalBill) || isNaN(servicesRendered) || isNaN(patientPayment)) {
        alert("Por favor ingrese valores válidos.");
        return;
    }

    // Lógica de auditoría
    const discrepancy = totalBill - servicesRendered;
    let resultMessage = "Todo parece correcto.";

    if (discrepancy !== patientPayment) {
        resultMessage = `La diferencia es de $${discrepancy.toFixed(2)}. Esto indica que podría haber un error en la facturación.`;
    }

    // Mostrar el resultado
    document.getElementById("result-text").textContent = resultMessage;
    document.getElementById("audit-result").classList.remove("hidden");
});
