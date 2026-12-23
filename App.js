
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("nav button");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const section = button.textContent.trim();
      alert("Bienvenue dans " + section + " sur ChipChat !");
    });
  });
});
