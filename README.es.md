<p align="center"><img src="assets/demo.gif" alt="ARA 1189 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1189 logo" width="120"></p>

# ARA 1189 — Plan contra la Soledad

**Siete pasos pequeños, una semana tranquila, como peces hallando la corriente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1189/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1189 crea un plan gradual de 7 días contra la soledad según tus minutos por día, nivel de comodidad (1–5), intereses y barreras. Cada día elige una actividad acorde a tus intereses cerca del nivel de comodidad del día, limita los minutos, añade una alternativa de baja energía y da un consejo por barrera. Si informas días completados, calcula la adherencia.

- Interfaz acuario turquesa oscuro con burbujas, peces y tanque de vidrio
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código

## Interfaz

![ARA 1189](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

No external dependencies. TypeScript on Node 22+ (native type stripping), standard library only.

```bash
./bin/ara1189 demo
./bin/ara1189 plan exemplo/plano.json
./bin/ara1189 grafico assets/grafico.svg
./bin/ara1189 serve   # http://127.0.0.1:11890
make check
```

## Demo determinista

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

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/): datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1189","porta":11890}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/plan` | crea un plan de 7 días desde JSON |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1:11890`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Límites honestos: ayuda amable de planificación, no es terapia ni consejo médico, y no es un servicio de crisis. Si la soledad viene con pensamientos de hacerte daño, contacta de inmediato con emergencias locales, una línea de crisis de tu país o una persona de confianza. Un profesional de salud puede ayudar con la soledad persistente.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
