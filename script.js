(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5571987055787";
  const LANDING_PAGE_LINK = "https://wa.me/5571987055787?text=Ol%C3%A1%21%20Encontrei%20seu%20contato%20pela%20Landing%20Page%20de%20infiltra%C3%A7%C3%A3o%20e%20gostaria%20de%20solicitar%20um%20atendimento.";

  const form = document.getElementById("contactForm");
  const error = document.getElementById("formError");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  // Todos os links mantêm a identificação da origem: Landing Page de infiltração.
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.href = LANDING_PAGE_LINK;
  });

  function getCampaignDetails() {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    return keys
      .map((key) => [key, params.get(key)])
      .filter(([, value]) => value && value.trim())
      .map(([key, value]) => `${key}: ${value.trim()}`);
  }

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (error) error.textContent = "";

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const location = String(data.get("location") || "").trim();
    const place = String(data.get("place") || "").trim();
    const details = String(data.get("details") || "").trim();

    if (!name || !phone || !location || !place || !details) {
      if (error) error.textContent = "Confira os campos obrigatórios antes de continuar.";
      return;
    }

    const campaign = getCampaignDetails();
    const lines = [
      "Olá! Encontrei seu contato pela Landing Page de infiltração e gostaria de solicitar um atendimento.",
      "",
      `Nome: ${name}`,
      `Telefone/WhatsApp: ${phone}`,
      `Bairro e cidade: ${location}`,
      `Onde está o problema: ${place}`,
      `Sinais observados: ${details}`,
      "",
      "Origem: Landing Page de detecção de infiltração"
    ];

    if (campaign.length) {
      lines.push("", "Dados da campanha:", ...campaign);
    }

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    // O WhatsApp é aberto com a mensagem pronta; o visitante revisa e envia.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  window.AlexandroInfiltracaoWhatsApp = Object.freeze({
    landingPage: LANDING_PAGE_LINK
  });
})();
