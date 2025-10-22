document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCita");
  const boton = document.getElementById("btnAgendar");
  const mensaje = document.getElementById("mensajeConfirmacion");

  boton.addEventListener("click", () => {
    if (!form.checkValidity()) {
      mensaje.textContent = "⚠️ Por favor completa todos los campos.";
      mensaje.style.color = "red";
      return;
    }

    const cita = {
      nombre: form.nombre.value,
      correo: form.correo.value,
      telefono: form.telefono.value,
      fecha: form.fecha.value,
      hora: form.hora.value,
      servicio: form.servicio.value
    };

    const citas = JSON.parse(localStorage.getItem("citas")) || [];
    citas.push(cita);
    localStorage.setItem("citas", JSON.stringify(citas));

    mensaje.textContent = "✅ Tu cita ha sido registrada exitosamente.";
    mensaje.style.color = "green";
    form.reset();
  });
});
