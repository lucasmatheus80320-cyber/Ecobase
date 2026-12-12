# EcoBase

Site comercial da EcoBase, construído com React, TypeScript, Vite, Tailwind CSS e Lucide Icons.

## Instalação e desenvolvimento

```bash
npm install
npm run dev
```

Abra o endereço indicado pelo Vite (normalmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

O build é gerado em `dist/` e usa `base: './'`, compatível com publicação estática no GitHub Pages.

## Configuração comercial

Edite `src/config/site.ts` para atualizar telefone do WhatsApp, e-mail, serviços, portfólio e planos. O número do WhatsApp deve ser informado somente com DDI + DDD + número, sem espaços ou símbolos. Enquanto estiver vazio, o formulário exibe um aviso e não abre um link fictício.

Projetos do portfólio estão identificados como demonstrações e não representam clientes reais.

## GitHub Pages

1. Faça push do projeto para um repositório GitHub.
2. Rode `npm run build`.
3. Publique a pasta `dist/` usando GitHub Actions, Pages pelo branch, ou uma ação de deploy estático.

Este projeto não foi publicado automaticamente.
