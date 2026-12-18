# Prompt per Copilot (VS Code), in ordine

Usali uno alla volta. Prima di ogni prompt controlla il risultato e fai commit solo dopo che funziona.

---

## Prompt 1: script di validazione

Crea la cartella `scripts/` e il file `scripts/valida-ricette.mjs`. È uno script Node.js senza dipendenze esterne (solo moduli built-in: `fs`, `path`).

Legge `ingredienti.json`, `preparazioni.json` e `abbinamenti.json` dalla root del repo e controlla:

1. Ogni `id` in ciascun file è unico nel proprio file.
2. Ogni `ingredienti[].id` di una preparazione esiste in `ingredienti.json`.
3. Ogni `componenti[].ref` di un abbinamento esiste come `id` in `preparazioni.json` oppure in `ingredienti.json`.
4. Per ogni ingrediente di una preparazione, l'unità usata (`g`, `ml`, `pz`) è uguale a `unita` dichiarata nell'ingrediente in `ingredienti.json`.
5. Ogni preparazione ha `porzioni` numerico maggiore di zero, `procedura` non vuota e `conservazione.frigo` e `conservazione.freezer`.
6. Ogni `componenti[].porzione` ha `valore` numerico e `unita` tra `porzioni`, `g`, `pz`.

Se trova errori, stampa un elenco con file, id e descrizione, poi esce con codice 1. Se non ne trova, stampa "OK" ed esce con codice 0.

Aggiungi nel `package.json` lo script `"valida": "node scripts/valida-ricette.mjs"`. Se il file non esiste, crealo con un campo `scripts`.

Non modificare i dati esistenti.

---

## Prompt 2: migrazione da ricette.json

Il file `ricette.json` ha lo schema vecchio. Crea `preparazioni.json` con lo schema nuovo, seguendo l'esempio in `preparazioni.json` allegato (campi: `id`, `tipo`, `titolo`, `proteine`, `carboidrati`, `verdure`, `tag`, `porzioni`, `ingredienti` con `id`/`quantita`/`unita`, `procedura`, `conservazione`, `nutrizione`).

Regole:
- Converti il chili di tacchino mantenendo l'`id` `chili-di-tacchino`.
- Ogni nome di ingrediente diventa un `id` in `ingredienti.json` (minuscolo, senza accenti, trattini al posto degli spazi). Se l'ingrediente non esiste, aggiungilo con `unita`, `reparto` e `nutrizione` a `null`.
- Dove il vecchio file ha una quantità testuale (es. "1 piccola", "2 spicchi"), convertila in numero e unità (`pz` per oggetti contabili, `g` per pesi, `ml` per liquidi).
- Non inventare calorie, proteine o tempi di conservazione: lascia `null` o `"da confermare"`.
- Non creare la tinga di maiale: la tinga è solo di pollo.

Non cancellare `ricette.json` finché non confermo che il sito funziona con il nuovo file.

---

## Prompt 3: pagina indice con ricerca e filtri

Aggiorna `index.html` in modo che:

- legga `preparazioni.json` invece di `ricette.json`;
- mostri una lista di preparazioni con titolo, proteine e tag;
- abbia una casella di ricerca che cerca nel titolo, nelle proteine, nelle verdure e negli ingredienti (anche se l'ingrediente non compare nel titolo: cercando "pollo" deve uscire la tinga);
- mantenga i filtri per proteina e carboidrato, e aggiunga un filtro per tag;
- ogni voce è un link a una pagina di dettaglio `preparazione.html?id=<id>`.

Vincoli:
- design mobile-first: il telefono è il dispositivo principale, la lista deve essere leggibile con una mano;
- nessun framework e nessun build step: HTML, CSS e JavaScript vanilla;
- nessun uso di `localStorage` per ora;
- testo in italiano.

---

## Prompt 4: pagina di dettaglio

Crea `preparazione.html`. Legge `id` dall'URL, carica `preparazioni.json` e `ingredienti.json`, poi mostra:

- titolo, proteine, verdure, tag e porzioni;
- tabella ingredienti con nome, quantità e unità presa da `ingredienti.json`;
- procedura numerata;
- conservazione in frigo e in freezer, con lo stato (`da confermare` se non verificato);
- un bottone "Ingredienti per 4 porzioni" che raddoppia le quantità (solo per visualizzazione, non modifica i dati).

Deve essere leggibile sul telefono con lo schermo acceso mentre si cucina: testo grande, nessuna informazione inutile sopra la procedura.

---

## Prompt 5: calendario e lista della spesa (da fare dopo i tre sopra)

Non ancora. Lo faremo in una sessione separata, con la funzione Netlify e Netlify Blobs e un token di scrittura. Non implementare nulla di questo finché non te lo chiedo.

---

## Regole generali per Copilot

- Non aggiungere dati nutrizionali inventati.
- Non cambiare il significato di `stato_dosi` o `"da confermare"`.
- Ogni modifica ai dati deve passare da `npm run valida` prima del commit.
- Commit in piccoli passi, con messaggi chiari in italiano.

# Istruzioni server
Nel terminale integrato di VS Code, se sei nella root del repository esegui cd .\ricette e poi py -m http.server 8000 (in alternativa python -m http.server 8000). Lascia il server attivo e apri http://localhost:8000/ nel browser; per il dettaglio usa http://localhost:8000/preparazione.html?id=tinga-di-pollo. Ferma il server con Ctrl+C.
