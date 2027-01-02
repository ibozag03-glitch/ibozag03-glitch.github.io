import KitchenScriptImage from '../assets/kitchenscript-home-page.webp'

export const projects = [
  {
    id: 1,
    name: "KitchenScript",
    featured: true,
    description:
      "KitchenScript est un recueil de recettes de cuisine aux allure de code, élaboré avec l'organisation BIMdev.",
    tech: "React · Vite · Vitest",
    state: "en ligne",
    image: KitchenScriptImage,
    link: "https://kitchenscript-bim.netlify.app",
    url: "https://github.com/BIMdevB2/KitchenScript",
  },
  {
    id: 2,
    name: "NigerShop",
    featured: false,
    description:
      "NigerShop est une plateforme web de commerce électronique destinée aux petits et grands commerçants du Niger.",
    tech: "Laravel · Inertia · React · Tailwind",
    state: "en développement",
    image: "",
    link: "",
    url: "https://github.com/ibozag03-glitch/NigerShop",
  },
  {
    id: 3,
    name: "FindIt",
    featured: false,
    description:
      "FindIt est un projet scolaire permettant de publier des annonces, gérer des favoris et contacter les vendeurs via une messagerie.",
    tech: "PHP · MySQL · React",
    state: "en maintenance",
    image: "",
    link: "",
    url: "https://github.com/ibozag03-glitch/FindIt",
  },
  {
    id: 4,
    name: "Messaging API",
    featured: false,
    description: "Projet d'étude pour s'exercer à Symfony et aux API REST.",
    tech: "Symfony · API Platform",
    state: "indisponible",
    image: "",
    link: "",
    url: "https://github.com/ibozag03-glitch/Messaging-API",
  },
];