// Public website settings. No database credentials or private keys belong here.
window.ASUMIT_CONFIG = {
  whatsappNumber: "18494069227",
  companyPhone: "849 406 9227",
  companyEmail: "info@asumitconstrucciones.com",
  serviceArea: "Santiago de los Caballeros, República Dominicana",
  facebookUrl: "",
  instagramUrl: ""
};

// Google Ads global site tag.
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "AW-18598008137");
const googleAdsTag = document.createElement("script");
googleAdsTag.async = true;
googleAdsTag.src = "https://www.googletagmanager.com/gtag/js?id=AW-18598008137";
document.head.appendChild(googleAdsTag);

// Keep policy sections out of the main page flow until a visitor opens a policy link.
const policyVisibilityStyle = document.createElement("style");
policyVisibilityStyle.textContent = `
  .privacy{display:none!important}
  .privacy:target{display:block!important}
  .mission-copy h2{color:#fff}
`;
document.head.appendChild(policyVisibilityStyle);
