# Marcas 2027 — Avaliador de Marcas

Clone fiel 1:1 (otimizado para telemóvel/mobile e desktop) do website **`avaliador-de-marcas.vercel.app`**, utilizando **WebP** como formato principal de imagens/fotografias e **SVG** para todos os ícones e logótipos, além da folha de estilos original (`styles-Dyw1BAjL.css`).

## Estrutura de páginas

- `/` (`index.html`) — Ecrã inicial mobile-first com o logótipo **Avaliador Premiado** (`logo-avaliador-premiado.svg`), a imagem principal em WebP (`foto-principal-avaliador-sem-logo-DA5QDPw0.webp`) e o botão `COMEÇAR AGORA`.
- `/cadastro` (`cadastro/index.html`) — Cadastro em 2 etapas (contacto + método de retirada **Multicaixa Express** ou **IBAN**).
- `/avaliar` (`avaliar/index.html`) — As 11 avaliações originais (`VOSS`, `Loro Piana`, `Zara`, `Multicaixa Express`, `Unitel Money`, `Fly Podcast`, `iPhone Pro`, `Ténis Galaxia GLX`, `JBL`, `TikTok` e `Casa das Estrelas`) somando `150.000 Kz`.
- `/fatura` (`fatura/index.html`) — Comprovativo de pedido de transferência Multicaixa Express / IBAN com notificação no topo.
- `/parabens` (`parabens/index.html`) — Ecrã de conclusão (`150.000 Kz`) com acesso ao vídeo explicativo.
- `/saque` (`saque/index.html`) — Resumo do saldo acumulado e geração de fatura.
- `/video` (`video/index.html`) — Transmissão em direto simulada com player VSL, reações e comentários com avatares reais.
- `/pagamento` (`pagamento/index.html`) — Página configurável de pagamento por referência Multicaixa (`PAYMENT_CONFIG`).

## Como executar localmente

```bash
python3 -m http.server 4173
```
