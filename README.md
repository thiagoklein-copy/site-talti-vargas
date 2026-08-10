# Talti Vargas — Site institucional

Landing page em Next.js (App Router) + TypeScript + Tailwind CSS para o personal trainer **Talti Vargas** (i9 Academia, Novo Hamburgo/RS). Conversão principal via WhatsApp (`wa.me`).

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build / produção

```bash
npm run build
npm start
```

Deploy na Vercel: conecte o repositório ou use `npx vercel`.

## Antes do lançamento

1. Substitua os placeholders em `public/images/` pelas fotos reais do Instagram (`hero-talti` e `about-talti`).
2. Confirme valores de planos com o Talti (cards usam “sob consulta”).
3. Ajuste `metadataBase` / URL canônica em `src/app/layout.tsx` para o domínio final.
4. Opcional: troque o link de avaliações Google pelo listing oficial quando tiver a URL definitiva.
