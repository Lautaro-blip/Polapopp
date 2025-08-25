console.log("Polapopp cargado correctamente");

fetch("data/productos.json")
  .then(res => res.json())
  .then(data => {
    console.log("Productos:", data);
  });

document.getElementById("form-newsletter")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("¡Gracias por suscribirte a nuestro newsletter!");
});

document.getElementById("form-contacto")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Tu mensaje fue enviado correctamente. ¡Gracias por contactarnos!");
});

document.querySelectorAll(".item img").forEach(img => {
  img.addEventListener("mouseover", () => img.style.transform = "scale(1.05)");
  img.addEventListener("mouseout", () => img.style.transform = "scale(1)");
});

