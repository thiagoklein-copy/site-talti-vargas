export const SITE = {
  name: "Talti Vargas",
  fullName: "Taltibio Araújo Vargas",
  title: "Personal Trainer",
  cref: "CREF 018945-G/RS",
  crefNumber: "018945-G/RS",
  phoneDisplay: "(51) 99366-0330",
  phoneE164: "+5551993660330",
  whatsappNumber: "5551993660330",
  address: {
    street: "R. João Pedro Schmitt - Rondônia",
    city: "Novo Hamburgo",
    state: "RS",
    postalCode: "93415-640",
    full: "R. João Pedro Schmitt - Rondônia, Novo Hamburgo - RS, 93415-640",
  },
  instagram: "@taltipersonal",
  instagramUrl: "https://www.instagram.com/taltipersonal/",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Talti+Vargas+Personal+Trainer+i9+Academia+Novo+Hamburgo",
  areaServed: "Novo Hamburgo, RS",
  priceRange: "$$",
} as const;

export const WHATSAPP_MESSAGE =
  "Oi Talti! Vi seu site e quero saber mais sobre os treinos 💪";

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "O Talti é um excelente profissional, com um conhecimento técnico acima da média, é dedicado, competente e sempre bem humorado.",
    author: "Laci K.",
  },
  {
    quote:
      "Talti é um profissional acima da média! Sempre buscando conhecimento para melhor atender seus alunos. Dedicado a entender e proporcionar o melhor atendimento, elaborando treinos específicos para cada objetivo e necessidade.",
    author: "Vanessa F.",
  },
  {
    quote:
      "O Talti é o melhor! Sempre muito competente e preocupado em dar seu melhor como professor. Tem muito conhecimento e sabe motivar demais os alunos. Com ele consegui resultados que nunca tinha atingido antes.",
    author: "Poliana K. D.",
  },
  {
    quote:
      "Excelente professor, didático, incentivador e cuidadoso, está sempre em busca dos melhores resultados físicos dos seus alunos. É muito disciplinado, cobra muito as execuções corretas para evitar lesões e atingir os objetivos desejados.",
    author: "Geraldine K.",
  },
  {
    quote:
      "Talti é um profissional diferenciado! Sabe motivar seus alunos(as), sempre buscando inovar e trazer exercícios específicos para atingir nossos resultados.",
    author: "Luisa B. G.",
  },
  {
    quote:
      "Excelente professor, atencioso e dedicado, sempre atento à execução dos exercícios. Treino personalizado com foco nas necessidades do aluno.",
    author: "Lucas D. F.",
  },
] as const;
