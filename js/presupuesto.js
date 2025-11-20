document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('formPresupuesto');
    const totalSpan = document.getElementById('total');
    const inputs = form.querySelectorAll('input, select');

    // Validación personalizada
    form.querySelector('[name="nombre"]').addEventListener('input', e => {
        e.target.value = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    });
    form.querySelector('[name="apellidos"]').addEventListener('input', e => {
        e.target.value = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    });
    form.querySelector('[name="telefono"]').addEventListener('input', e => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0,9);
    });

    function calcular() {
        let base = parseFloat(form.producto.value) || 0;
        let plazo = parseInt(form.plazo.value) || 6;
        let extras = 0;

        document.querySelectorAll('[data-extra]:checked').forEach(ch => {
            extras += parseFloat(ch.value);
        });

        let recargoPlazo = 1;
        if (plazo <= 3) recargoPlazo = 1.20;
        else if (plazo > 6) recargoPlazo = 0.90;

        let total = (base + extras) * recargoPlazo;
        totalSpan.textContent = total.toLocaleString('es-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }

    inputs.forEach(el => el.addEventListener('change', calcular));
    inputs.forEach(el => el.addEventListener('input', calcular));

    form.addEventListener('submit', e => {
        if (!form.checkValidity()) {
            e.preventDefault();
            alert('Por favor, completa correctamente todos los campos');
        } else {
            alert('¡Presupuesto enviado correctamente! Te contactaremos en menos de 24h');
        }
    });

    calcular();
});