// Mostrar animaciones al hacer scroll
const fadeElements = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
});
fadeElements.forEach((el) => observer.observe(el));

// Expandir/cerrar temas al hacer clic
const temas = document.querySelectorAll(".tema-titulo");
temas.forEach((titulo) => {
  titulo.addEventListener("click", () => {
    const tema = titulo.parentElement;
    tema.classList.toggle("activo");
  });
});
