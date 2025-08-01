document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS animations
  AOS.init({
    duration: 1000,
    once: true
  });
});

// ✅ Keep showSection outside so HTML onclick can use it
function showSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.style.display = "flex"; // Make sure it's visible
    section.scrollIntoView({ behavior: 'smooth' });
    section.classList.add('visible');
  }
}
