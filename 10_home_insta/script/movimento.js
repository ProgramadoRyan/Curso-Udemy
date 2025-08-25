const container = document.querySelector(".img-container");
const img = container.querySelector("img");

container.addEventListener("mousemove", (e) => {
  let x = (e.offsetX / container.offsetWidth - 0.5) * 30; // até 30° no eixo Y
  let y = (e.offsetY / container.offsetHeight - 0.5) * -30; // até 30° no eixo X
  img.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
});

container.addEventListener("mouseleave", () => {
  img.style.transform = "rotateX(0deg) rotateY(0deg)"; // volta ao normal
});
