# Marcas 2027 — Avaliador de Marcas

Clone estilizado e completo do fluxo web **Avaliador de Marcas**, construído em HTML, CSS (tokens OKLCH) e JavaScript puro, pronto para deploy estático na Vercel ou GitHub Pages.

## Páginas incluídas

- `/` (`index.html`) — Página inicial com destaque visual, tipografia **Inter** e CTA principal (`COMEÇAR AGORA`).
- `/cadastro` (`cadastro/index.html`) — Fluxo de cadastro em 2 etapas (dados de contacto + método de retirada **Multicaixa Express** ou **IBAN**) com validação e modal de confirmação.
- `/avaliar` (`avaliar/index.html`) — Questionário interativo com 11 marcas e produtos, barra de progresso até `150.000 Kz`, avaliação em 5 níveis, perguntas específicas por marca e persistência de saldo em `localStorage`.
- `/parabens` (`parabens/index.html`) — Ecrã de conclusão exibindo o saldo acumulado e chamada para o vídeo explicativo.
- `/saque` (`saque/index.html`) — Resumo do saldo, contagem de marcas avaliadas e modal de resumo do levantamento.
- `/video` (`video/index.html`) — Feed de transmissão explicativa com contador dinâmico, reações flutuantes e comentários interativos.

## Como executar localmente

```bash
python3 -m http.server 4173
```

Depois aceda a `http://localhost:4173` no navegador.
