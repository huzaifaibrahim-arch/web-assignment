const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menu-btn");

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// EDIT: put your real email here
const myEmail = "your-email@example.com";

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const subject = encodeURIComponent("Message from " + name);
  const body = encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);
  window.location.href = "mailto:" + myEmail + "?subject=" + subject + "&body=" + body;
});
