// Public website settings. No database credentials or private keys belong here.
window.ASUMIT_CONFIG = {
  whatsappNumber: "18494069227",
  companyPhone: "849 406 9227 / 829-422-6063",
  companyEmail: "info@asumitconstrucciones.com",
  serviceArea: "Santiago de los Caballeros y zona norte, RD",
  facebookUrl: "",
  instagramUrl: ""
};

// Keep policy sections out of the main page flow until a visitor opens a policy link.
const policyVisibilityStyle = document.createElement("style");
policyVisibilityStyle.textContent = `
  .privacy{display:none!important}
  .privacy:target{display:block!important}
  .mission-copy h2{color:#fff}
`;
document.head.appendChild(policyVisibilityStyle);
