<p align="center"><img src="assets/demo.gif" alt="ARA 1189 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1189 logo" width="120"></p>

# ARA 1189 — Plano de Solidão

**Sete passos pequenos, uma semana calma — como peixes achando a corrente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1189/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1189 monta um plano gradual de 7 dias contra a solidão a partir dos seus minutos por dia, nível de conforto (1–5), interesses e barreiras. Cada dia escolhe uma atividade combinada aos interesses perto do nível de conforto do dia, limita os minutos, adiciona alternativa de baixa energia e dá uma dica por barreira. Se você informar dias concluídos, ele calcula a adesão.

- Interface aquário turquesa-escuro com bolhas, peixes e tanque de vidro
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1189](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

No external dependencies. TypeScript on Node 22+ (native type stripping), standard library only.

```bash
./bin/ara1189 demo
./bin/ara1189 plan exemplo/plano.json
./bin/ara1189 grafico assets/grafico.svg
./bin/ara1189 serve   # http://127.0.0.1:11890
make check
```

## Demo determinística

```text
ARA 1189 — Loneliness Plan (demo, 2026-12-17)
Day 1 level 2  5 min  Send a friendly voice note  (fallback: send_song)
Day 2 level 2  7 min  Send a song you love to someone  (fallback: photo_share)
Day 3 level 2 14 min  Share a short book note in a group/chat  (fallback: send_song)
Day 4 level 3 30 min  Invite someone for a walk  (fallback: send_song)
Day 5 level 3 30 min  Visit a book club/library event  (fallback: send_song)
Day 6 level 3 25 min  Short walk where people pass by  (fallback: send_song)
Day 7 level 4 30 min  Host a tiny tea/coffee at home  (fallback: send_song)
141 planned minutes/week · comfort 2 -> 4 · adherence 57% · barrier tips: shyness, evenings
Note: gentle planning aid, not therapy or a crisis service; in crisis seek local emergency/crisis line or a trusted person.
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1189","porta":11890}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | monta plano de 7 dias a partir do JSON |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1:11890`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Limites honestos: ajuda gentil de planejamento, não é terapia nem orientação médica, e não é serviço de crise. Se a solidão vier com pensamentos de se machucar, procure imediatamente emergência local, uma linha de crise do seu país ou uma pessoa de confiança. Um profissional de saúde pode ajudar na solidão persistente.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
