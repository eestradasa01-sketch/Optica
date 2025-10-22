document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContacto");
  const confirmacion = document.getElementById("confirmacionContacto");
  const panel = document.getElementById("contactoLateral");
  const toggleBtn = document.getElementById("btnToggleContacto");

  // Toggle del panel lateral
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      panel.classList.toggle("oculto");
    });
  }

  // Formulario de contacto
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombreContacto").value;
      const correo = document.getElementById("correoContacto").value;
      const mensaje = document.getElementById("mensajeContacto").value;

      const mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];
      mensajes.push({ nombre, correo, mensaje, fecha: new Date().toLocaleString() });
      localStorage.setItem("mensajes", JSON.stringify(mensajes));

      form.reset();
      confirmacion.textContent = "✅ Tu mensaje ha sido enviado correctamente.";
      setTimeout(() => confirmacion.textContent = "", 4000);
    });
  }
});
