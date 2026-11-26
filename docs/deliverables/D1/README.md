# D1 — Analisi dei requisiti

I file Markdown in questa cartella sono i sorgenti del [PDF D1](D1-requirements-analysis.pdf).

| Sezione | Sorgente |
| --- | --- |
| Copertina e registro | [Frontespizio](front-matter.md) |
| 1. Progetto e perimetro | [Progetto](project.md) |
| 2. Requisiti funzionali | [RF](requirements/functional/) |
| 3. Requisiti non funzionali | [RNF](requirements/non-functional/) |
| 4. Use Case UML e descrizioni | [Casi d’uso](use-cases/) e [diagrammi](diagrams/) |
| 5. User Stories e Acceptance Criteria | [Storie utente](user-stories/) |
| 6. Design front-end | [Sezione mockup](front-end.md) e [sorgenti WireMD](mockups/) |
| 7. User Flow | [Flussi utente](user-flows/) |
| 8. Traceability | [Matrici](traceability.md) |
| 9. Gestione modifiche e decisioni aperte | [Decisioni](decisions.md) |
| Appendice A | [Riferimenti](references.md) |

## Generare il PDF

Servono Pandoc (3.14 o successivo) e Typst. Dalla radice del repository:

```sh
sh docs/deliverables/D1/build.sh
```

Per verificare una bozza senza sostituire il PDF, passa come argomento un altro percorso di output, ad esempio `./d1-preview.pdf`. Lo script definisce l’ordine delle sezioni; all’interno delle cartelle, i file sono ordinati per ID con due cifre.

Il PDF usa le immagini della revisione 0.3. I diagrammi Mermaid e i mockup WireMD già presenti restano modificabili e non vengono renderizzati automaticamente: per cambiare una figura nel PDF, aggiorna anche l’immagine referenziata dal Markdown della sezione.

## Incongruenze da rivedere

La migrazione conserva le incongruenze della bozza senza cambiare i requisiti:

- [UF-01](user-flows/UF-01.md), il diagramma cittadino e [UC-03](use-cases/UC-03.md)/[UC-04](use-cases/UC-04.md) mostrano o indicano il visitatore prima dell’autenticazione; [RF-01](requirements/functional/RF-01.md) richiede l’autenticazione prima della consultazione.
- La postcondizione di [UC-06](use-cases/UC-06.md) descrive il ritiro anziché l’adesione; [UC-07](use-cases/UC-07.md) prevede possibili limitazioni al ritiro, mentre [RF-19](requirements/functional/RF-19.md) lo definisce libero.
- I riferimenti di MU-07 corrispondono a quelli di MU-05, non a quelli dell’accesso.
