export type ProjectStatus = "Em produção" | "Em homologação" | "MVP" | "Estudo";

export type CaseSection = {
  title: string;
  items: string[];
};

export type FeaturedProject = {
  slug: string;
  name: string;
  client: string;
  summary: string;
  role: string;
  status: ProjectStatus;
  year: string;
  stack: string[];
  /** Fatos verificáveis no código, exibidos como prova de qualidade. */
  proof: string[];
  context: string;
  sections: CaseSection[];
  repoUrl?: string;
  liveUrl?: string;
  /** Código de cliente: repositório privado, sem link público. */
  privateCode?: boolean;
};

export type OtherProject = {
  name: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "adega-jhow",
    name: "Adega Jhow",
    client: "Adega e distribuidora de bebidas",
    summary:
      "Loja online, PDV e painel de pedidos em tempo real para uma adega, com frete calculado pela distância.",
    role: "Desenvolvimento full stack, do levantamento à entrega",
    status: "Em homologação",
    year: "2026",
    stack: ["Next.js 15", "TypeScript", "Firebase", "Zustand", "Tailwind CSS", "Cloudinary"],
    proof: [
      "34 arquivos de teste automatizado",
      "Baixa de estoque em transação",
      "Regras de acesso no Firestore",
    ],
    context:
      "Um único sistema para a adega vender online e no balcão com o mesmo estoque, calcular o frete automaticamente e acompanhar cada pedido até a entrega. O pedido continua chegando no WhatsApp da loja, agora formatado e com link de rastreamento.",
    sections: [
      {
        title: "Para o cliente final",
        items: [
          "Catálogo com busca, categorias e ordenação.",
          "Montagem de drinks e combos com preço recalculado a cada escolha.",
          "Checkout com delivery ou retirada, busca de CEP e frete calculado pela distância até a adega.",
          "Cupons de desconto fixos ou percentuais e pagamento por Pix, cartão ou dinheiro com troco.",
          "Página pública de acompanhamento com a linha do tempo do pedido.",
        ],
      },
      {
        title: "Para a operação",
        items: [
          "Painel em Kanban que avisa novos pedidos com alerta visual e sonoro.",
          "PDV para vendas no balcão, com combos, troco e baixa de estoque.",
          "Cadastro de produtos, categorias, cupons, horário de funcionamento e regras de frete.",
          "Cancelamentos repõem o estoque em transação, uma única vez.",
        ],
      },
      {
        title: "Decisões técnicas",
        items: [
          "Mudanças de status passam por rotas de API autenticadas que validam a ordem das etapas.",
          "Credenciais do Firebase Admin e do Cloudinary ficam só no servidor.",
          "Emuladores do Firebase permitem testar navegador, API e permissões sem tocar dados reais.",
          "Cache de geocodificação e otimização de imagens documentados com medições de antes e depois.",
        ],
      },
    ],
    privateCode: true,
  },
  {
    slug: "lavande",
    name: "Lavandé",
    client: "Marca de perfumaria e cosméticos",
    summary:
      "Implantação de loja online, caixa e painel de gestão para uma marca com 36 produtos em 11 linhas.",
    role: "Implantação, customização e testes sobre base PHP do DevClub",
    status: "Em homologação",
    year: "2026",
    stack: ["PHP 8", "MySQL", "Docker", "Mercado Pago", "PWA"],
    proof: [
      "Testes de autorização e segurança",
      "Assinatura do webhook validada",
      "Migração de catálogo idempotente",
    ],
    context:
      "A Lavandé precisava vender online e no balcão com o mesmo estoque e o mesmo cadastro. Parti de um sistema base de loja e PDV e o adaptei à operação da marca: catálogo, fragrâncias, regras de pagamento e o ambiente de desenvolvimento.",
    sections: [
      {
        title: "O que entreguei",
        items: [
          "Migração do catálogo real: 36 produtos em 11 linhas, com fragrâncias como variações disponíveis no carrinho e no caixa.",
          "Vitrine organizada por linha, com carrossel acessível por toque, setas e teclado.",
          "Checkout para visitante, sem exigir cadastro antes da compra.",
          "Crediário próprio desativado também no servidor, sem apagar o histórico.",
        ],
      },
      {
        title: "Segurança e confiabilidade",
        items: [
          "Script de migração que só roda localmente, gera backup antes e bloqueia reaplicação.",
          "Produtos de teste ligados a vendas são desativados, não apagados, para preservar o histórico.",
          "Testes de autorização, isolamento do checkout e verificação da assinatura do webhook do Mercado Pago.",
          "Ambiente em Docker e documentação de passagem entre computadores, sem senhas no repositório.",
        ],
      },
    ],
    privateCode: true,
  },
  {
    slug: "sabor-real",
    name: "Sabor Real",
    client: "Restaurante delivery",
    summary:
      "API de delivery com áreas separadas para cliente, cozinha e motoboy, construída com segurança desde o início.",
    role: "Arquitetura e desenvolvimento da API e do front-end",
    status: "MVP",
    year: "2026",
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions"],
    proof: [
      "Controle de acesso por perfil",
      "Pedidos com chave de idempotência",
      "CI com lint, typecheck e testes",
    ],
    context:
      "Um sistema de delivery próprio precisa atender três pessoas diferentes, cliente, administrador e motoboy, sem que uma enxergue ou altere o que é da outra. A API foi desenhada em torno dessa separação.",
    sections: [
      {
        title: "Arquitetura",
        items: [
          "Monorepo com API, front-end e um pacote de tipos compartilhados entre eles.",
          "Módulos separados de autenticação, catálogo, pedidos, entrega, jobs e auditoria.",
          "Rotas próprias para cliente, administrador e motoboy, cada uma com seu perfil de acesso.",
          "Postgres com migrations versionadas; worker separado para tarefas em segundo plano.",
        ],
      },
      {
        title: "Segurança",
        items: [
          "Sessão em cookies httpOnly, refresh token com rotação e proteção contra CSRF.",
          "CORS por lista de origens permitidas, rate limit e cabeçalhos de segurança com Helmet.",
          "Pedidos exigem chave de idempotência, evitando cobrança duplicada em reenvios.",
          "Erros em produção não expõem detalhes; cada requisição recebe um ID rastreável nos logs.",
        ],
      },
      {
        title: "Qualidade",
        items: [
          "Testes de fumaça de segurança, autenticação, catálogo e fluxo completo de pedido com banco real.",
          "Healthcheck de liveness e de readiness com verificação dos bancos.",
          "Pipeline de CI e checklist de release antes de cada deploy.",
        ],
      },
    ],
    repoUrl: "https://github.com/RafaelsXavi/Projeto-SaborReal",
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "DevBurguer",
    description: "Loja de hamburgueria com checkout, painel administrativo e API própria.",
    stack: ["React", "Node.js", "Express"],
    repoUrl: "https://github.com/RafaelsXavi/dev-burguer-api",
  },
  {
    name: "Agendamento de serviços",
    description: "Aplicação para marcar e gerenciar horários de atendimento.",
    stack: ["JavaScript"],
    repoUrl: "https://github.com/RafaelsXavi/Desafio-Agendamento-de-servicos",
    liveUrl: "https://desafio-agendamento-de-servicos.vercel.app",
  },
  {
    name: "A Gente Clínica",
    description:
      "Automação de agendamento de consultas integrando formulários, Google Calendar e Notion via n8n.",
    stack: ["n8n", "Google Calendar", "Notion"],
  },
];

export function getProject(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}
