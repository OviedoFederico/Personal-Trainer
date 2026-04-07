const WA_PHONE = "5493511234567"; // TODO: reemplazar por el WhatsApp real (sin +, sin espacios)

function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message || "Hola, quiero agendar una consulta.");
  return `https://wa.me/${WA_PHONE}?text=${text}`;
}

function setYear() {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupWhatsAppButtons() {
  const nodes = document.querySelectorAll(".js-whatsapp");
  nodes.forEach((el) => {
    const msg = el.getAttribute("data-wa-message") || "Hola, quiero agendar una consulta.";
    el.setAttribute("href", buildWhatsAppLink(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
}

function setupForm() {
  const form = document.querySelector("[data-form]");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const goal = String(fd.get("goal") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const lines = [
      "Hola, quiero una consulta.",
      name ? `Nombre: ${name}` : null,
      phone ? `Mi WhatsApp: ${phone}` : null,
      goal ? `Objetivo: ${goal}` : null,
      message ? `Mensaje: ${message}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener");
  });
}

function setupMobileMenu() {
  const btn = document.querySelector(".menu-btn");
  const mobile = document.querySelector(".mobile-nav");
  if (!btn || !mobile) return;

  const setOpen = (open) => {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) mobile.removeAttribute("hidden");
    else mobile.setAttribute("hidden", "");
  };

  setOpen(false);

  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  mobile.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a) setOpen(false);
  });
}

setYear();
setupWhatsAppButtons();
setupForm();
setupMobileMenu();

