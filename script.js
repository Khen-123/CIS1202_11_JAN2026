function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function showSkillsTab(targetId) {
  const panels = document.querySelectorAll(".tab-panel");
  panels.forEach((panel) => {
    panel.classList.toggle("is-visible", panel.id === targetId);
  });

  const buttons = document.querySelectorAll(".tab-button");
  buttons.forEach((button) => {
    const target = button.getAttribute("data-target");
    button.classList.toggle("active", target === targetId);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-button");
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-target");
      showSkillsTab(targetId);
    });
  });
});


