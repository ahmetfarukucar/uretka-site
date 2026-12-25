/* Üretka: mobil menü ve iletişim formu. Animasyonlar yalnızca CSS ile yapılır. */
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("y");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape" || !nav.classList.contains("open")) return;
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    });
  }

  // İletişim formu: mesajı e-posta uygulamasında açar
  const form = document.getElementById("contact-form");
  if (form) {
    // "Proje teklifi alın" bağlantılarından gelince konu hazır seçili olsun
    if (new URLSearchParams(location.search).get("konu") === "teklif") {
      form.topic.value = "Özel yazılım teklifi";
    }
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const to = form.dataset.mail;
      const subject = "Üretka — " + form.topic.value;
      const body = form.message.value + "\n\n— " + form.name.value + (form.phone.value ? "\n" + form.phone.value : "");
      location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
});
