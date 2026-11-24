# Requisiti del Sistema — Facciamo Trento (docs/requirements.md)

Il presente documento costituisce l'estratto operativo di Requirements Engineering per la piattaforma **Facciamo Trento**, destinato a risiedere nel repository Git sotto `docs/requirements.md`. Esso definisce il dominio del problema (*WHAT & WHY*), raccogliendo attori, requisiti funzionali, requisiti non funzionali, casi d'uso e l'indice del backlog delle User Story.

## 1. Attori del Sistema

Gli attori rappresentano i ruoli esterni o gli utenti che interagiscono direttamente con la piattaforma Facciamo Trento per raggiungere un obiettivo di valore.

* **Visitatore (Utente anonimo)**: Utente non ancora autenticato che accede alla schermata di benvenuto, alla pagina di login e alle funzioni di registrazione.
* **Cittadino autenticato**: Utente registrato che può esplorare la mappa delle attività, visualizzare i dettagli dei meet-up, esprimere o ritirare adesioni e gestire il proprio profilo utente.
* **Organizzatore (ruolo cittadino)**: Cittadino autenticato che crea una nuova proposta di attività, specifica i parametri del gruppo, individua ed avvia eventuali richieste per spazi comunali e gestisce la propria proposta.
* **Operatore comunale / Gestore di spazio**: Ruolo amministrativo responsabile dell'esame e della verifica delle richieste d'uso degli spazi comunali, nonché della pubblicazione delle iniziative istituzionali del Comune di Trento.
* **Amministratore della piattaforma**: Ruolo tecnico e di gestione incaricato di esaminare i feedback degli utenti e dell'AI, gestendo il mantenimento delle proposte in piattaforma.

## 2. Requisiti Funzionali (RF)

I requisiti funzionali specificano le funzionalità e i comportamenti osservabili erogati dal sistema. La legenda indica l'origine della voce: `[C]` = Confermato dal pitch/materiale iniziale; `[P]` = Proposta da validare; `[D]` = Decisione del team (revisione v0.3).

| Codice | Titolo Requisito | Origine | Descrizione del Requisito |
| :--- | :--- | :--- | :--- |
| **RF-01** | Consultazione attività | `[C]` | Il sistema deve consentire la consultazione delle attività esclusivamente ai cittadini autenticati, nel perimetro coperto dal progetto. |
| **RF-02** | Esplorazione geografica | `[C]` | Il sistema deve mostrare ai cittadini autenticati una mappa delle attività pubblicate, per individuare proposte nella zona di interesse. |
| **RF-03** | Dettaglio proposta | `[C]` | Il sistema deve rendere consultabili descrizione, data o periodo, zona, fabbisogno di partecipanti e stato della proposta. |
| **RF-04** | Creazione proposta | `[C]` | Il sistema deve permettere a un cittadino autenticato di proporre un’attività indicando descrizione, data/ora, zona e, quando necessario, numero minimo di partecipanti. Se l’attività richiede uno spazio prenotabile, la proposta resta non pubblicata fino a conferma dell’autorizzazione. |
| **RF-05** | Adesione | `[C]` | Il sistema deve consentire ai cittadini di esprimere un’adesione a una proposta aperta. |
| **RF-06** | Stato di formazione gruppo | `[C]` | Il sistema deve gestire una soglia minima opzionale per la formazione del gruppo. Per le proposte con soglia comunica il raggiungimento del minimo e, se le adesioni scendono sotto la soglia, ripristina lo stato «In cerca di partecipanti». Per le altre attività non applica una soglia. |
| **RF-07** | Aggiornamento del gruppo | `[C]` | Il sistema deve informare gli utenti coinvolti quando si forma il gruppo associato a una proposta. |
| **RF-08** | Individuazione spazi | `[C]` | Il sistema deve aiutare l’organizzatore a individuare, tra gli spazi comunali inclusi nel pilota, quelli pertinenti all’attività. |
| **RF-09** | Richiesta di spazio | `[C]` | Il sistema deve supportare due modalità per richiedere uno spazio: richiesta interna valutata dal gestore abilitato o rinvio alla procedura esterna del gestore. Il rinvio esterno non costituisce autorizzazione. |
| **RF-10** | Verifica dello spazio | `[C]` | Il sistema deve permettere al gestore autorizzato di registrare l’esito delle richieste interne e deve consentire la registrazione della conferma verificata delle procedure esterne. Uno spazio è confermato solo a seguito della verifica della disponibilità e delle condizioni d’uso. |
| **RF-11** | Esito della richiesta | `[P]` | Il sistema deve mostrare all’organizzatore lo stato della richiesta (in attesa, confermata, rifiutata). Se l’attività necessita dello spazio, la pubblicazione è subordinata alla conferma dell’autorizzazione, anche nel caso di procedura esterna. |
| **RF-12** | Pubblicazione iniziative del Comune | `[C]` | Il sistema deve consentire agli operatori comunali autorizzati di pubblicare iniziative istituzionali consultabili dai cittadini. |
| **RF-13** | Classificazione assistita | `[C]` | Il sistema deve elaborare le descrizioni delle attività per suggerire categorie pertinenti, anche attraverso un supporto AI. |
| **RF-14** | Suggerimenti coerenti con interessi | `[C]` | Il sistema deve suggerire attività affini agli interessi indicati dal cittadino. |
| **RF-15** | Notifiche su interessi | `[C]` | Il sistema deve inviare comunicazioni sulle attività pertinenti soltanto agli utenti che hanno scelto di riceverle. |
| **RF-16** | Dati aggregati per Comune | `[C]` | Il sistema deve rendere consultabili agli operatori comunali dati aggregati su tipologie di proposte, localizzazioni, gruppi formati e fasce orarie di domanda. |
| **RF-17** | Riservatezza preferenze | `[C]` | Il sistema non deve mostrare agli operatori comunali le preferenze personali identificabili dei singoli cittadini. |
| **RF-18** | Gestione accesso ruoli | `[P]` | Il sistema deve richiedere la registrazione e l’autenticazione per accedere a qualsiasi funzione operativa, inclusa la mappa. Deve consentire accesso con email/password oppure Google e distinguere i permessi di cittadino, operatore comunale, gestore di spazio e amministratore della piattaforma. |
| **RF-19** | Ritiro adesione | `[P]` | Il sistema deve consentire il ritiro libero dell’adesione, aggiornare immediatamente il conteggio e notificare l’organizzatore. Se previsto un minimo, il gruppo torna «In cerca di partecipanti» quando scende sotto soglia. |
| **RF-20** | Gestione proposta | `[P]` | Il sistema deve consentire all’organizzatore di modificare o annullare le proprie proposte, avvisando i partecipanti delle modifiche rilevanti; modifiche a luoghi con autorizzazione possono richiedere una nuova verifica. |
| **RF-21** | Regole di pubblicazione e autorizzazione | `[D]` | Il sistema deve pubblicare immediatamente le attività in luoghi senza autorizzazione richiesta e trattenere in bozza/in attesa quelle legate a spazi prenotabili finché l’autorizzazione non è confermata. |
| **RF-22** | Chat delle attività | `[D]` | Il sistema deve rendere disponibile una chat per ogni attività, accessibile al proponente e ai partecipanti iscritti. Chi ritira l’adesione perde l’accesso alla conversazione. |
| **RF-23** | Feedback e gestione contenuti | `[D]` | Il sistema deve consentire l'invio di feedback dagli utenti e la verifica automatica delle descrizioni mediante AI. L’amministratore della piattaforma deve poter valutare tali comunicazioni e gestire la visibilità dell'attività. |
| **RF-24** | Separazione amministrativa | `[D]` | Il sistema deve distinguere operatori comunali, autorizzati alle attività del Comune e alla dashboard aggregata, dagli amministratori della piattaforma. |
| **RF-25** | Gestione dei metodi di autenticazione | `[D]` | Il sistema deve consentire l’autenticazione mediante email e password oppure tramite Google; l’accesso alle funzionalità è sempre subordinato a una sessione autenticata. |

## 3. Requisiti Non Funzionali (RNF)

I requisiti non funzionali definiscono i vincoli qualitativi, prestazionali, di sicurezza e di usabilità del sistema.

| Codice | Categoria | Obiettivo Qualitativo | Modalità di Verifica / Stato |
| :--- | :--- | :--- | :--- |
| **RNF-01** | Prestazioni | Misurare tempi di visualizzazione della mappa, della ricerca e dell'apertura dei dettagli sotto carico rappresentativo. | Test di carico; soglie numeriche da definire con gli stakeholder. |
| **RNF-02** | Disponibilità | Garantire la continuità operativa del servizio e la corretta persistenza delle proposte e delle sessioni. | Monitoraggio uptime e backup; SLA da concordare. |
| **RNF-03** | Accessibilità | Assicurare la fruibilità dell'interfaccia secondo gli standard di accessibilità web per utenti con disabilità. | Test di conformità WCAG / W3C; livello da verificare con il committente. |
| **RNF-04** | Usabilità | Consentire ai nuovi cittadini di esplorare, proporre e aderire alle attività in modo intuitivo e senza guida esterna. | Test usabilità con campione utenti; metri e tassi da concordare. |
| **RNF-05** | Protezione Dati | Limitare l'accesso alle informazioni personali per ruolo e garantire che i report comunali contengano solo dati aggregati senza preferenze individuali. | Verifiche di autorizzazione sui ruoli e revisione dei report aggregati. |
| **RNF-06** | Compatibilità | Assicurare il corretto funzionamento su web browser desktop e mobile e sui diversi sistemi operativi. | Matrice di compatibilità browser/dispositivi da verificare. |
| **RNF-07** | Affidabilità Stati | Evitare che una richiesta di spazio «in verifica» o non autorizzata venga erroneamente presentata come confermata o pubblica. | Test automatizzati sulle transizioni di stato e sulla gestione degli esiti. |
| **RNF-08** | Trasparenza AI | Distinguere in modo chiaro e trasparente i suggerimenti e le categorizzazioni proposte dall'AI dai dati inseriti dagli utenti. | Revisione dell'interfaccia utente e delle etichette dei suggerimenti AI. |

## 4. Tabella dei Casi d'Uso (Use Cases - UC)

I Casi d'Uso modellano gli scenari d'interazione tra gli attori e il sistema per il raggiungimento di un obiettivo.

| ID | Nome Use Case | Attore Principale | Requisito Funzionale Collegato |
| :--- | :--- | :--- | :--- |
| **UC-01** | Registrarsi | Visitatore | `RF-18`, `RF-25` |
| **UC-02** | Accedere | Visitatore | `RF-18`, `RF-25` |
| **UC-03** | Esplorare attività | Cittadino autenticato | `RF-01`, `RF-02` |
| **UC-04** | Visualizzare dettagli | Cittadino autenticato | `RF-03` |
| **UC-05** | Creare proposta | Organizzatore | `RF-04`, `RF-20`, `RF-21` |
| **UC-06** | Aderire ad attività | Cittadino autenticato | `RF-05`, `RF-06` |
| **UC-07** | Gestire adesione | Cittadino autenticato | `RF-19` |
| **UC-08** | Consultare gruppo | Organizzatore | `RF-06`, `RF-07` |
| **UC-09** | Richiedere spazio | Organizzatore | `RF-08`, `RF-09`, `RF-11`, `RF-21` |
| **UC-10** | Valutare richiesta | Operatore comunale / gestore | `RF-10`, `RF-11` |
| **UC-11** | Pubblicare iniziativa | Operatore comunale | `RF-12`, `RF-24` |
| **UC-12** | Consultare statistiche | Operatore comunale | `RF-16`, `RF-17`, `RF-24` |
| **UC-13** | Visualizzare suggerimenti | Cittadino autenticato | `RF-13`, `RF-14` |
| **UC-14** | Ricevere aggiornamenti | Cittadino autenticato | `RF-07`, `RF-15` |
| **UC-15** | Gestire contenuti | Amministratore piattaforma | `RF-23`, `RF-24` |
| **UC-16** | Consultare e scrivere nella chat | Cittadino / Organizzatore | `RF-22` |

## 5. Indice del Product Backlog (User Stories - US)

Di seguito è riportato l'indice delle User Story che compongono il Product Backlog di Facciamo Trento, tracciate verso Requisiti, Use Case e relative Issue su GitHub.

| ID Story | Titolo e Ruolo Utente | Riferimenti RF / UC | Criteri di Accettazione Sintetici (AC) | Issue GitHub |
| :--- | :--- | :--- | :--- | :--- |
| **US-01** | **Esplorazione su mappa**<br>*Come cittadino, voglio esplorare le attività su mappa, per scoprire i meet-up nella mia zona.* | `RF-01`, `RF-02`, `RF-03`<br>`UC-03`, `UC-04` | **AC-US01-01**: Mostra proposte della zona pilota.<br>**AC-US01-02**: Stato vuoto esplicito se non ci sono proposte. | Issue #1 |
| **US-02** | **Creazione proposta**<br>*Come organizzatore, voglio proporre un'attività, per raccogliere un gruppo.* | `RF-04`, `RF-20`<br>`UC-05` | **AC-US02-01**: Campi obbligatori e numero minimo opzionale.<br>**AC-US02-02**: Blocco pubblicazione se lo spazio richiede autorizzazione. | Issue #2 |
| **US-03** | **Adesione ad attività**<br>*Come cittadino, voglio aderire a un'attività, per confermare la mia partecipazione.* | `RF-05`, `RF-06`<br>`UC-06` | **AC-US03-01**: Registrazione adesione e aggiornamento conteggio.<br>**AC-US03-02**: Messaggio d'errore motivato in caso di impedimento. | Issue #3 |
| **US-04** | **Notifica gruppo formato**<br>*Come organizzatore, voglio sapere quando il gruppo è formato, per procedere con l'incontro.* | `RF-06`, `RF-07`<br>`UC-08`, `UC-14` | **AC-US04-01**: Distinzione tra «In cerca di partecipanti» e «Gruppo formato».<br>**AC-US04-02**: Ripristino stato sotto soglia in caso di ritiri. | Issue #4 |
| **US-05** | **Individuazione spazi**<br>*Come organizzatore, voglio individuare spazi comunali, per valutare la sede dell'attività.* | `RF-08`<br>`UC-09` | **AC-US05-01**: Consultazione ristretta agli spazi del pilota.<br>**AC-US05-02**: Nessuno spazio indicato come prenotato senza verifica. | Issue #5 |
| **US-06** | **Richiesta di spazio**<br>*Come organizzatore, voglio inviare richiesta per uno spazio, per avviarne la verifica.* | `RF-09`, `RF-11`<br>`UC-09` | **AC-US06-01**: Richiesta interna in attesa o link a procedura esterna.<br>**AC-US06-02**: Il rinvio esterno non costituisce autorizzazione. | Issue #6 |
| **US-07** | **Valutazione spazio gestore**<br>*Come gestore, voglio esaminare le richieste di spazio, per autorizzare l'uso rispettando le condizioni.* | `RF-10`, `RF-11`<br>`UC-10` | **AC-US07-01**: Gestore interno approva/rifiuta; attestazione per esterni.<br>**AC-US07-02**: Solo l'esito positivo rende lo spazio confermato. | Issue #7 |
| **US-08** | **Iniziative del Comune**<br>*Come operatore comunale, voglio pubblicare iniziative istituzionali, per informare i cittadini.* | `RF-12`<br>`UC-11` | **AC-US08-01**: Pubblicazione e visibilità nell'esplorazione.<br>**AC-US08-02**: Blocco pubblicazione con dati incompleti. | Issue #8 |
| **US-09** | **Suggerimenti per interesse**<br>*Come cittadino, voglio ricevere suggerimenti affini ai miei interessi, per trovare attività rilevanti.* | `RF-13`, `RF-14`<br>`UC-13` | **AC-US09-01**: Utilizzo delle categorie per il suggerimento.<br>**AC-US09-02**: Distinzione trasparente delle etichette AI. | Issue #9 |
| **US-10** | **Gestione notifiche**<br>*Come cittadino, voglio attivare/disattivare le notifiche su interessi, per controllare le comunicazioni.* | `RF-15`<br>`UC-14` | **AC-US10-01**: Toggle e configurazione categorie notifiche.<br>**AC-US10-02**: Nessun invio di suggerimenti senza consenso. | Issue #10 |
| **US-11** | **Dati aggregati Comune**<br>*Come operatore comunale, voglio consultare dati aggregati, per comprendere la domanda sul territorio.* | `RF-16`, `RF-17`<br>`UC-12` | **AC-US11-01**: Dashboard con indicatori aggregati per area/categoria.<br>**AC-US11-02**: Nessuna esposizione di preferenze individuali. | Issue #11 |
| **US-12** | **Modifica/Annullamento**<br>*Come organizzatore, voglio aggiornare o annullare la proposta, per mantenere corrette le informazioni.* | `RF-20`<br>`UC-05` | **AC-US12-01**: Divieto di modifica su proposte altrui.<br>**AC-US12-02**: Notifica ai partecipanti e aggiornamento stato. | Issue #12 |
| **US-13** | **Ritiro adesione libero**<br>*Come cittadino, voglio ritirare un'adesione in ogni momento, per gestire liberamente i miei impegni.* | `RF-19`<br>`UC-07` | **AC-US13-01**: Ritiro libero dell'adesione dell'utente.<br>**AC-US13-02**: Aggiornamento conteggio e avviso all'organizzatore. | Issue #13 |
| **US-14** | **Autenticazione e Ruoli**<br>*Come utente, voglio accedere con email/password o Google, per usare le funzioni riservate al mio ruolo.* | `RF-18`, `RF-25`<br>`UC-01`, `UC-02` | **AC-US14-01**: Mappa e funzioni operative riservate agli utenti loggati.<br>**AC-US14-02**: Separazione permessi tra operatore e amministratore. | Issue #14 |
| **US-15** | **Chat di attività**<br>*Come partecipante iscritto, voglio scrivere nella chat dell'attività, per coordinarmi con il gruppo.* | `RF-22`<br>`UC-16` | **AC-US15-01**: Accesso limitato a proponente e iscritti.<br>**AC-US15-02**: Revoca accesso immediata in caso di ritiro adesione. | Issue #15 |
| **US-16** | **Gestione contenuti**<br>*Come amministratore, voglio esaminare i feedback AI e utenti, per gestire i contenuti della piattaforma.* | `RF-23`, `RF-24`<br>`UC-15` | **AC-US16-01**: Visualizzazione elenco feedback utenti/AI.<br>**AC-US16-02**: Decisione umana obbligatoria per la gestione contenuti. | Issue #16 |
| **US-17** | **Pubblicazione vincolata**<br>*Come organizzatore, voglio che la mia attività sia pubblicata solo quando autorizzata, per trasparenza.* | `RF-09`, `RF-10`, `RF-11`, `RF-21`<br>`UC-05`, `UC-09`, `UC-10` | **AC-US17-01**: Pubblicazione immediata per luoghi senza prenotazione.<br>**AC-US17-02**: Stato non pubblicato finché lo spazio non è confermato. | Issue #17 |
