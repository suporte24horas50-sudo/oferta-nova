import hero1000 from "@/assets/marmitas-hero-1000.webp";
import hero560 from "@/assets/marmitas-hero-560.webp";
import hero760 from "@/assets/marmitas-hero-760.webp";

/** Foto principal em 3 tamanhos: o celular baixa a versão leve. */
export const HERO_IMAGE = {
  src: hero760,
  srcSet: `${hero560} 560w, ${hero760} 760w, ${hero1000} 1000w`,
  sizes: "(min-width: 768px) 480px, 85vw",
};
