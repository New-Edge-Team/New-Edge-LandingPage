export const promo = {
  // Cambia el id cuando cambies de promo: así se vuelve a mostrar a quien ya cerró la anterior
  id: "winter-madness-2026",
  // Pon false para apagar el popup cuando termine la oferta
  enabled: true,
  // true: se muestra una vez por visita. false: en cada carga de página
  oncePerSession: false,
  image: "/images/popup.webp",
  title: "Winter Madness window sale",
  alt: "Winter Madness window replacement sale: $240 per window, regular price $470. Financing available. Price does not include labor or disposal fees. 7-window minimum. Applies to white vinyl double-hung windows, Advanced Window Corp 5300 Series, clear glass size 24 by 48 inches. Limited quantity, first come, first served. Call (773) 249-8838.",
} as const;
