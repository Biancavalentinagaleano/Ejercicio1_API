async function convertir() {
    const monto = document.getElementById("monto").value;

    if (monto === "" || monto <= 0) {
        alert("Ingrese un monto válido en USD");
        return;
    }

    const url = "https://v6.exchangerate-api.com/v6/3ddf98120f6cda556e26cbbd/latest/USD";

    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        const tasas = datos.conversion_rates;

        const guaranies = monto * tasas.PYG;
        const pesosArg = monto * tasas.ARS;
        const reales = monto * tasas.BRL;

        document.getElementById("resultados").innerHTML = `
            <h3>Resultados:</h3>
            <p><strong>Guaraníes (PYG):</strong> ${guaranies.toLocaleString()}</p>
            <p><strong>Peso Argentino (ARS):</strong> ${pesosArg.toLocaleString()}</p>
            <p><strong>Real Brasileño (BRL):</strong> ${reales.toLocaleString()}</p>
        `;

    } catch (error) {
        document.getElementById("resultados").innerHTML = "Error al obtener datos de la API.";
    }
}
