# Utente registrato

Trascrizione di [utente_registrato (1).pdf](<utente_registrato (1).pdf>), senza revisione del modello originale.
Mermaid non supporta nativamente i diagrammi UML dei casi d'uso: i nodi arrotondati rappresentano i casi d'uso e i rettangoli gli attori.
La freccia «generalizzazione» indica che l'organizzatore è una specializzazione dell'utente; non rappresenta un flusso operativo.

```mermaid
flowchart LR
    utente["utente"]
    organizzatore["organizzatore"]

    gestione(["Gestire adesione UC-07"])
    esplorazione(["Esplorare attività UC-03"])
    adesione(["Aderire attività UC-06"])
    dettagli(["Visualizzare dettagli UC-04"])
    gruppo(["Consultare gruppo UC-08"])
    proposta(["Creare proposta UC-05"])
    spazio(["Richiedere spazio UC-09"])

    organizzatore -->|"«generalizzazione»"| utente
    utente --- gestione
    utente --- esplorazione
    utente --- adesione
    organizzatore --- gruppo
    organizzatore --- proposta

    dettagli -.->|"«extend»"| esplorazione
    adesione -.->|"«include»"| dettagli
    spazio -.->|"«extend»"| proposta
```
