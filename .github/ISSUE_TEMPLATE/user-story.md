---
name: User Story
about: Template standard per la creazione di una nuova User Story nel backlog di progetto
title: 'US-XX: <Titolo della User Story>'
labels: 'user-story'
assignees: ''
---

# US-XX: <Titolo della User Story>

**Come** <ruolo / tipo di utente>,  
**Voglio** <azione o funzionalità richiesta>,  
**In modo da** <beneficio ottenuto o valore di business>.

---

## 📋 Riferimenti e Metadata
* **Requisiti Funzionali**: `RF-XX`
* **Casi d'Uso (Use Case)**: `UC-XX`
* **Stima (Story Points)**: `X SP`
* **Dipendenze**: `Nessuna` / `#Issue_ID`

---

## 🎯 Criteri di Accettazione (Acceptance Criteria)

### AC-USXX-01: <Titolo sintetico del primo scenario>
* **Given** <stato iniziale del sistema / precondizione>
* **When** <azione eseguita dall'utente o chiamata alla rotte API>
* **Then** <risultato atteso, risposta HTTP o cambio di stato del sistema>

### AC-USXX-02: <Titolo sintetico del secondo scenario>
* **Given** <stato iniziale del sistema / precondizione>
* **When** <azione eseguita dall'utente o chiamata alla rotte API>
* **Then** <risultato atteso, risposta HTTP o cambio di stato del sistema>

---

## 🛠️ Task Tecnici (Scomposizione Operativa)
- [ ] **T0 - Testing (TDD)**: Scrittura dei test di accettazione automatizzati (Jest / Supertest) derivati dagli Acceptance Criteria (test inizialmente fallimentari - "rossi").
- [ ] **T1 - Modello Dati**: Definizione/aggiornamento dello schema dati e delle entità di persistenza (Mongoose / PostgreSQL).
- [ ] **T2 - Backend API**: Implementazione dei controller e delle rotte Express secondo il contratto `api/oas3.yaml`.
- [ ] **T3 - Frontend UI**: Sviluppo dell'interfaccia utente (componenti Vue.js / integrazione API).
- [ ] **T4 - Documentazione**: Aggiornamento delle specifiche e del file `docs/requirements.md`.

---

## 🟢 Definition of Ready (DoR)
- [ ] La storia rispetta i principi **INVEST** (Indipendente, Negoziabile, di Valore, Stimabile, Piccola, Testabile).
- [ ] Gli Acceptance Criteria (AC) sono chiaramente definiti nel formato *Given-When-Then*.
- [ ] La stima in Story Points è stata discussa e concordata con il team.
- [ ] Le eventuali dipendenze tecniche o di dominio sono state identificate e risolte.

---

## 🏁 Definition of Done (DoD)
- [ ] Tutti i test automatizzati correlati agli Acceptance Criteria sono eseguiti con successo ("verdi").
- [ ] Il contratto OpenAPI (`api/oas3.yaml`) è stato aggiornato con gli eventuali nuovi endpoint o modifiche.
- [ ] La Pull Request è stata sottoposta a Code Review e approvata da almeno un membro del team.
- [ ] I file di tracciabilità (`docs/requirements.md`) e la documentazione di supporto sono stati aggiornati nella PR.
