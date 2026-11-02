# Cosa manca (TODO)

## Fatto
- [x] 16 coordinate, ricerca, navigazione a sezioni, responsive tablet, dark mode, favicon
- [x] Correzioni: lista tecniche
- [x] Storia del problema (Basket Weaver): pagine-immagine per 9 coordinate
- [x] Storia del meridiano: elemento/organo/yin-yang/funzione per tutti i 16
- [x] Atteggiamenti: tabella 14 posizioni per tutti i 16
- [x] Sezione **Costituzioni & Temperamenti** (manuale Costituzioni-Finale-2014): 3 biotipi,
      6 costituzioni MTC, 2 procedure di test, tabella riassuntiva, confronto, 8 capitoli di teoria
- [x] Essenze (nome+tipo) per tutti i 16; dettagli (squilibri + "Mi impegno") per Vaso Concezione
- [x] Percorso guidato **Costituzione + Temperamento** (`#cost/coppia`): 2 passi (6 punti chiave →
      6 polsi) e sintesi della sola coppia (confronto, convergenze/divergenze, motti)
- [x] Eccezione **Milza / Pancreas** sui Punti d'Allarme: test Trapezio Medio (Milza) vs
      Gran Dorsale (Pancreas); scelto l'organo mostra solo i suoi NL, NV e reflessologia

- [x] **Modi** (PDF «Modi Per Samuele») su ogni sezione della coordinata: NL, NV,
      Fiori/Atteggiamenti, Forme Pensiero & Sensazioni (frasi con le 2 voci IrF/IoF),
      Reflessologia, Acu Touch + tabella zona/tocco, Ologramma della Genealogia,
      elenco completo dei Modi digitali. Dati in `assets/js/modi_data.js`, immagini in
      `assets/modi/`. Test: `node tools/test_modi_ricerca.js`.
- [x] Barra di ricerca sempre visibile: fuori dagli elenchi evidenzia il testo
      (`mark.shl`) in qualunque sezione, con contatore risultati.

- [x] **Pazienti, Sessioni e Agenda** (`#paz`) — specifica in `PROMPT_SESSIONI.md`.
      Dati cifrati in locale: IndexedDB + WebCrypto (AES-GCM 256, PBKDF2-SHA256 600k),
      passphrase, auto-lock 5 min, nessun server. Codice: `assets/js/store.js` (vault),
      `assets/js/pazienti.js` (UI), `assets/css/pazienti.css`.
      Include: anagrafica, sessioni con **cattura automatica** di ciò che si consulta
      durante la seduta, timeline e confronto con la precedente, agenda con stati ed
      export `.ics`, backup cifrato `.kin`, stampa scheda/riepilogo, export ed
      eliminazione per singolo paziente. Test: `node tools/test_vault.js`.
- [x] **Nessun server fornito** (scelta legale, non tecnica): `config.js` ha `syncUrl` vuoto e
      `syncAuto: false`. Chi non gestisce un server non è responsabile del trattamento ex
      art. 28 GDPR; privacy e termini sono stati riscritti di conseguenza (`LEGAL_VER: "2"`,
      così gli operatori riaccettano la versione nuova). Il codice del Worker resta in `sync/`
      per chi vuole ospitarselo: in quel caso il ruolo di responsabile è suo.
- [x] **Sync fra dispositivi**, end-to-end cifrato: Cloudflare Workers + D1 (piano gratuito).
      Il server vede solo ciphertext; token = seconda metà della derivazione PBKDF2.
      Conflitti last-write-wins, cancellazioni con lapidi. Codice e istruzioni in `sync/`.
      Test: `node tools/test_sync.js`, `node tools/test_worker.js`.
      Per aggiungere un dispositivo serve importare il backup (il salt viaggia lì).

- [x] **Collegamenti fra le sezioni** (`assets/js/links.js`): un grafo con perno il meridiano
      che unisce coordinate, punti d'allarme e costituzioni, normalizzando le denominazioni
      diverse dei tre manuali ("Milza" / "Milza (sx)" / "M – P" / "M4"). Ogni scheda mostra
      dove ritrovare le informazioni correlate e la mappa 3D ha indirizzi profondi
      (`#punti/mer/<id>`, `#punti/mer/<id>/<sigla>`, `#punti/p/<id>`).
      Test: `node tools/test_links.js` (197 controlli).
- [x] **Anteprima delle sedute** nella timeline del paziente: coordinate testate con esito
      (pallino verde/rosso/grigio) oppure, se non ne sono state aggiunte a mano, ciò che l'app
      ha registrato da sola durante la seduta, più una riga di indicatori (durata, scala
      pre→post, correzioni, essenze, compiti, foto, note). Prima mostrava data e trattino.
- [x] **Indicatore «i dati vengono salvati»** in testata: tre stati (area non creata /
      bloccata / sbloccata) più lo stato del sync, aggiornato da `Vault.onLock`/`onUnlock`.

- [x] **Più collegamenti interni ovunque**: il grafo di `links.js` guadagna quattro
      dimensioni oltre al meridiano — elemento (5 movimenti), coppia yin/yang, orologio cinese
      (prima / dopo / opposto) e le 14 posizioni di un muscolo — più l'indice dei fiori. Il testo
      discorsivo dei manuali diventa cliccabile (`Links.autolink`): nomi di meridiano e alias,
      muscoli, costituzioni, biotipi e sigle di punti MTC ("VC8", "M4", "P1" → mappa 3D). Le
      voci dei metadati non sono più testo morto ("Accoppiato con", "Somatotipo", "Foglietto",
      "Meridiani", "Punto di test", i sei polsi). I capitoli di teoria delle Costituzioni si
      citano a vicenda con termini ricavati dai loro titoli. Nelle note del paziente, che
      restano modificabili, i riferimenti riconosciuti compaiono come chip sotto al campo.
      Test: `node tools/test_links.js` (1559 controlli, compresa la sicurezza dell'autolink:
      niente markup iniettato, niente link annidati, mai una parola dentro un'altra).

- [x] **Seduta: registrare quello che si tocca, con riscontro** — il «＋» (visibile solo a
      seduta aperta) sta su **tutte le schede**: intestazione di ogni sezione della coordinata,
      modi, voci IrF/IoF, immagini, elenchi NL/NV, elenco dei Punti d'Allarme e sezioni delle
      Costituzioni. Un tocco su un punto della mappa 3D, su un punto di meridiano o sulle
      Tavole 2D registra da sé. Ogni registrazione conferma a schermo cosa è finito nella
      seduta; la barra conta le voci e mostra l'ultima. Coordinate testate: si sceglie la
      **coordinata intera** (1° e 2° meridiano) e l'esito è separato per **destra e sinistra**.
- [x] **Riepilogo della seduta** con le frasi scelte, oltre a essenze e compiti, da stampare,
      copiare o mandare al paziente su WhatsApp o per email.
- [x] **Frase da comporre e consegnare** (Fiori/Atteggiamenti e Forme Pensiero & Sensazioni):
      si scelgono verbo (tramutare / trasformare / trascendere / dissolvere), «mi impegno»
      oppure «accetto» e la voce ottenuta dal test; la frase si compone sotto, sul colore del
      meridiano, e si copia, si manda su WhatsApp o per email, o si registra nella seduta.
- [x] **Sblocco giornaliero**: la passphrase si digita una volta al giorno (chiave non
      estraibile in IndexedDB fino a mezzanotte). Prima l'auto-lock a 5 minuti scattava a metà
      seduta e faceva sparire la barra di registrazione.
- [x] **Passphrase persa**: dalla schermata di blocco, «Ho perso la passphrase» spiega che non
      c'è recupero e permette di cancellare l'area e ricrearla con una passphrase nuova
      (conferma scrivendo `CANCELLA`). Da lì si può anche importare un backup `.kin` di un
      altro dispositivo, se se ne ricorda *quella* passphrase.

- [x] Sezione **Manuali** (`#man`, `assets/js/manuali.js`): le dispense dei corsi trascritte
      in schede (titolo, test d'ingresso, procedura, TC/TL, tabelle, appunti a mano a parte).
      Testo cliccabile (meridiani, punti → mappa 3D, rimandi fra schede dello stesso manuale);
      ogni meridiano e coordinata mostra «Nei manuali». Tutti e 5 i manuali del 19/10/2026:
      Occhi (85 schede), Sindromi Energetiche (80), NeuroGastro 3 (45), 9 Dolori del Cuore (31),
      Basi della Vita (21); dal 02/11/2026 anche Monitoraggio Muscolare (9) e Atteggiamenti con
      le Essenze (10). Test: `node tools/test_manuali.js`.
- [x] Sezione **Emozioni** (`#emo`, richiesta del 18/09/2026): si cerca un'emozione, una forma
      pensiero o uno squilibrio di un fiore (1.136 voci) e si apre la coppia muscolo + posizione
      con le sole sezioni Posizione, Fiori/Atteggiamenti, Forme Pensiero. Da un meridiano si vede
      la tabella delle 14 posizioni con IrF/IoF e fiori.
- [x] Squilibri di Devil's Claw e Star of Bethlehem (dal manuale Atteggiamenti, pag. 7 e 39):
      ora tutte le essenze hanno i loro squilibri.
- [x] La posizione sul **proprio** meridiano (es. Vaso Concezione → pos. 1) si apre: prima il
      2° elenco escludeva il 1° meridiano e la coppia uguale era rifiutata.
- [x] Autolink: un nome di meridiano di una parola in minuscolo («freddi nel cuore», «fegato»
      fra le carni) non è più un link; in maiuscolo («il Cuore») sì.
- [x] Dubbio Costituzioni yang-ming / TR5: non è un errore. NeuroGastro 3 (6 punti chiave dei
      livelli) dà proprio TR 5 = Yang Ming.
- [x] **Debug generale dei manuali (02/11/2026)**: tutti gli 11 PDF confrontati pagina per pagina
      con l'app (testo estratto, OCR Windows sulle scansioni). Controllati: sigle dei punti, passi
      numerati delle procedure, titoli, tabelle, 1.613 immagini referenziate (nessuna mancante).
      Cuore, Sindromi, NeuroGastro, Occhi, Costituzioni, Modi, Basi della Vita, dispensa Basket
      Weaver e pagine per muscolo del Monitoraggio: completi (la teoria è riassunta, i dati
      operativi trascritti per intero). Mancavano due blocchi, ora nella sezione Manuali:
      **Monitoraggio Muscolare** (teoria, pag. 5-19: 9 schede) e **Atteggiamenti con le Essenze**
      (introduzione, circuito, modi digitali e procedura completa, pag. v-xx: 10 schede).
      Non trascritti di proposito: «Dove trovare il materiale» (fornitori, pag. xxi) e bibliografie.
- [x] **Collegamenti interni (02/11/2026)**: verificati tutti i link delle schede (0 rotti; ora
      è un test). Nuovi: titoli e alias delle schede cliccabili in tutti i manuali e nel resto
      dell'app (il manuale aperto ha la precedenza); glossario verso la teoria («circuito»,
      «cambio d'indicatore», «modo del Tempo», «muscolo indicatore», NL/NV e «Chapman», «cellule
      a fuso», «meridiano oggetto/di riferimento», «Shu del dorso», «Meridiani Straordinari»);
      «punto d'allarme» → sezione Punti; in ogni scheda «Stesso argomento in altri manuali» e
      «Citata in»; nelle sezioni della coordinata «Nei manuali» verso Monitoraggio e Atteggiamenti;
      nelle Costituzioni le schede del loro livello (NeuroGastro, Sindromi).

## Da fare
- [ ] Immagini Basket Weaver **per posizione** (corpo, mani, piedi, ruota) per le 7 coordinate
      mancanti (Maestro del Cuore, TR/Tiroide, TR/Surrenali, Vescica Biliare, Fegato, Polmone,
      Intestino Crasso) → serve il 2° volume del manuale.
      La *riflessologia* di queste 7, però, non manca più: dal PDF «Basket Weaver» (non dal
      manuale) sono state estratte le due tabelle unificate — `assets/modi/riflessologia_mano.jpg`
      e `riflessologia_piede.jpg` — che coprono tutti e 16 i meridiani e ora compaiono in fondo
      alla sezione Reflessologia di ogni coordinata, con la sigla da cercare sulla mappa
      (oggetto sul lato dominante, riferimento sull'altro).
- [ ] Pazienti — fuori MVP, da fare solo se servono davvero: vista settimana a griglia
      dell'agenda (ora è elenco per giorno), ricorrenze, notifiche locali, modelli di
      sessione, registro prestazioni/CSV.

## Pipeline dati
Tutti i contenuti stanno in tools/*.json (atteggiamenti, essenze_dettaglio, storia) + ESS in
generate_data.py. Rigenerare: `python tools/generate_data.py`.
Costituzioni: `tools/costituzioni.json` (prodotto da `tools/extract_costituzioni.py`, che rilegge il
PDF) → `python tools/generate_costituzioni.py` → `assets/js/costituzioni_data.js`.
Test: `node tools/test_costituzioni.js` (serve jsdom: `npm install --no-save jsdom`) — 104 test, coprono anche
il percorso coppia e il test discriminante Milza/Pancreas.
