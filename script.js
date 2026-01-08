// ===== EFECTO DE NAVBAR AL HACER SCROLL =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")

  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled")
  } else {
    navbar.classList.remove("navbar-scrolled")
  }
})

// ===== SMOOTH SCROLL PARA ENLACES DE NAVEGACIÓN =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      const navbarHeight = document.querySelector(".navbar").offsetHeight
      const targetPosition = target.offsetTop - navbarHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })

      // Cerrar el menú móvil si está abierto
      const navbarCollapse = document.querySelector(".navbar-collapse")
      if (navbarCollapse.classList.contains("show")) {
        navbarCollapse.classList.remove("show")
      }
    }
  })
})

// ===== ANIMACIÓN DE APARICIÓN AL HACER SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Aplicar animación a las tarjetas
const animateElements = document.querySelectorAll(
  ".service-card, .industry-card, .certificate-card, .stat-card, .client-logo, .contact-card",
)

animateElements.forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// ===== ANIMACIÓN DE NÚMEROS EN ESTADÍSTICAS =====
const animateNumbers = () => {
  const statNumbers = document.querySelectorAll(".stat-number")

  statNumbers.forEach((stat) => {
    const finalNumber = Number.parseInt(stat.textContent)
    let currentNumber = 0
    const increment = finalNumber / 50
    const hasPlus = stat.textContent.includes("+")

    const updateNumber = () => {
      currentNumber += increment
      if (currentNumber < finalNumber) {
        stat.textContent = Math.floor(currentNumber) + (hasPlus ? "+" : "")
        requestAnimationFrame(updateNumber)
      } else {
        stat.textContent = finalNumber + (hasPlus ? "+" : "")
      }
    }

    // Iniciar animación cuando sea visible
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateNumber()
            statObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )

    statObserver.observe(stat)
  })
}

// Ejecutar animación de números
animateNumbers()

// ===== EFECTO PARALLAX EN HERO =====
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroContent = document.querySelector(".hero-content")

  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
    heroContent.style.opacity = 1 - scrolled / window.innerHeight
  }
})

// ===== HOVER EFFECT EN TARJETAS DE SERVICIO =====
const serviceCards = document.querySelectorAll(".service-card")

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transition = "all 0.3s ease"
  })
})

// ===== CAMBIAR COLOR DEL NAVBAR AL LLEGAR A DIFERENTES SECCIONES =====
const sections = document.querySelectorAll("section[id]")

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 100
    const sectionId = section.getAttribute("id")

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
})

// ===== PREVENIR COMPORTAMIENTO POR DEFECTO EN ENLACES DE CONTACTO =====
// Los enlaces de email, WhatsApp y teléfono funcionarán correctamente sin preventDefault

console.log("Portafolio de Añguie cargado correctamente ✓")
