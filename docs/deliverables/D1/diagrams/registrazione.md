# Accesso e registrazione

Trascrizione di [registrazione.pdf](registrazione.pdf), senza revisione del modello originale.
Mermaid non supporta nativamente i diagrammi UML dei casi d'uso: i nodi arrotondati rappresentano i casi d'uso e i rettangoli gli attori.

```mermaid
flowchart LR
    anonimo["utente anonimo"]
    google["Google SSO"]
    serverEmail["server email"]

    login(["Effettuare login"])
    registrazione(["nuovo utente registrato"])
    email(["Inserire email"])
    password(["Inserire password"])

    anonimo --- login
    anonimo --- registrazione
    login --- google
    registrazione --- serverEmail
    registrazione -.->|"«include»"| email
    registrazione -.->|"«include»"| password
```
