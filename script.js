// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after choosing a section
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the navigation link for the section currently on screen
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// MP4 Video Upload & Preview
const mp4Input = document.getElementById("mp4Input");
const videoPreviewWrap = document.getElementById("videoPreviewWrap");
const videoPlayer = document.getElementById("videoPlayer");
const videoFileName = document.getElementById("videoFileName");
const removeVideoBtn = document.getElementById("removeVideoBtn");
let currentVideoUrl = null;

mp4Input.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (file.type !== "video/mp4" && !file.name.toLowerCase().endsWith(".mp4")) {
    alert("Please upload an MP4 video file.");
    mp4Input.value = "";
    return;
  }

  if (currentVideoUrl) {
    URL.revokeObjectURL(currentVideoUrl);
  }

  currentVideoUrl = URL.createObjectURL(file);
  videoPlayer.src = currentVideoUrl;
  videoFileName.textContent = file.name;
  videoPreviewWrap.hidden = false;
});

removeVideoBtn.addEventListener("click", () => {
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  if (currentVideoUrl) {
    URL.revokeObjectURL(currentVideoUrl);
    currentVideoUrl = null;
  }
  mp4Input.value = "";
  videoPreviewWrap.hidden = true;
});
