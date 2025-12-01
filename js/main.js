// Manejo del formulario de contacto
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Obtener los valores del formulario
      const nombre = document.getElementById("nombre").value
      const correo = document.getElementById("correo").value
      const telefono = document.getElementById("telefono").value
      const mensaje = document.getElementById("mensaje").value

      // Validación básica
      if (!nombre || !correo || !mensaje) {
        alert("Por favor completa los campos requeridos (Nombre, Correo y Mensaje)")
        return
      }

      // Mostrar mensaje de éxito
      const successMessage = document.getElementById("successMessage")
      successMessage.classList.remove("d-none")

      // Limpiar el formulario
      contactForm.reset()

      // Ocultar el mensaje después de 5 segundos
      setTimeout(() => {
        successMessage.classList.add("d-none")
      }, 5000)

      // Nota: En una aplicación real, aquí enviarías los datos a un servidor
      console.log("Formulario enviado:", { nombre, correo, telefono, mensaje })
    })
  }

  // Actualizar el enlace activo en la navegación
  updateActiveNavLink()

  // Listener para cambios en el hash de la URL
  window.addEventListener("hashchange", updateActiveNavLink)
})

function updateActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

// Efectos de hover suave
document.addEventListener("DOMContentLoaded", () => {
  const serviceCards = document.querySelectorAll(".service-card")

  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })
})
