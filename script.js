const links = document.querySelectorAll(".link-item");

links.forEach((link) => {
  link.addEventListener("pointermove", (event) => {
    const rect = link.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    link.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(241, 187, 100, 0.24), rgba(255, 255, 255, 0.08) 42%)`;
  });

  link.addEventListener("pointerleave", () => {
    link.style.background = "";
  });
});
