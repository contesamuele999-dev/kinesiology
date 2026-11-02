/* Manuale «Atteggiamenti con le Essenze» — schede per manuali.js (formato descritto lì).
   Fonte: «Manuale degli Atteggiamenti» (International Institute of Applied
   Physiology, ricerca di R. D. Utt; trad. it. Marco Rado), pagine introduttive
   in numeri romani. Fiori, squilibri, affermazioni e le tabelle delle 14
   posizioni per meridiano sono già nelle coordinate e nella sezione Emozioni.
   `pag` = numero di pagina stampato sul manuale (non quello del PDF). */
(function () {
  (window.MANUALI = window.MANUALI || []).push({
    id: "atteggiamenti",
    titolo: "Atteggiamenti con le Essenze",
    breve: "Atteggiamenti",
    sotto: "Introduzione, tecniche e procedura del corso",
    autore: "International Institute of Applied Physiology (R. D. Utt) — trad. Marco Rado",
    intro: [
      "Le pagine introduttive del manuale: a cosa servono atteggiamenti, affermazioni, essenze floreali e diapason, come si monitora e si usa il circuito, i modi digitali e la procedura completa del corso.",
      "Fiori, squilibri e affermazioni di ogni meridiano, con la tabella delle 14 posizioni, sono nelle sezioni Fiori/Atteggiamenti e Forme Pensiero di ogni coordinata e nella sezione Emozioni."
    ],
    capitoli: [
      {
        id: "introduzione", titolo: "Introduzione",
        schede: [
          {
            id: "scopo", titolo: "Lo scopo del libro", alias: ["amore senza limiti", "essenza floreale", "essenze floreali"], sotto: "Amore senza limiti · le essenze floreali", pag: "v",
            info: [
              "L'amore senza limiti è lo stato in cui corpo, mente e spirito sono bilanciati e integrati, lo stato ideale in cui c'è la salute perfetta. Chi reagisce senza attaccamento a un atteggiamento può agire responsabilmente e amare incondizionatamente.",
              "Il libro permette di portare in superficie e modificare gli atteggiamenti che danneggiano sé e gli altri: seguendo le procedure passo per passo si scopre da quali atteggiamenti negativi si è affetti e come usare affermazioni, essenze floreali e diapason per cambiarli. Chi segue il corso usa il monitoraggio muscolare e i meridiani per scegliere quali affermazioni, essenze e diapason usare e come.",
              "Un'essenza floreale è un liquido estremamente diluito che contiene l'essenza e le vibrazioni di un fiore. Serve a chiarire la mente cosciente e a risolvere le credenze negative: agisce al livello in cui prendiamo decisioni subconsce su emozioni, salute, energia, direzioni di vita, capacità e relazioni (Ian White)."
            ]
          },
          {
            id: "atteggiamenti-corpo", titolo: "Come atteggiamenti e pensieri influenzano il corpo", sotto: "La legge di Ohm: E = I × R", pag: "vi-vii",
            info: [
              "Il corpo comunica come il pilota automatico di un aereo: entrambi mandano e ricevono messaggi, uno con i fili elettrici, l'altro con il sistema nervoso. La legge di Ohm aiuta a capire come atteggiamenti e pensieri agiscono sul corpo.",
              "La corrente che attraversa una resistenza genera un voltaggio, come un fiume calmo nella valle larga diventa veloce e turbolento nel canyon.",
              "In un aereo la direzione di volo si chiama atteggiamento, e il pilota automatico corregge il timone per mantenerla. Nell'uomo l'atteggiamento dà la direzione al comportamento: quando incontra un attaccamento o un pensiero fisso nasce un conflitto interno, e l'attrito crea emozioni e sentimenti intensi che fanno funzionare male corpo, mente e spirito. La persona ha sintomi di debolezza fisica, perde la capacità di reagire (la volontà) e si scoraggia.",
              "Di solito la correzione parte dal malfunzionamento fisico o dal dolore emotivo, ma senza correggere gli atteggiamenti e le forme di pensiero negative che portano allo squilibrio il risultato è solo temporaneo. Le emozioni sono il risultato degli atteggiamenti (o credenze) e dei pensieri fissi (o attaccamenti): E = I × R."
            ],
            tabelle: [{ titolo: "La legge di Ohm, nell'elettricità e nel corpo", col: ["", "Elettricità", "Corpo umano"], righe: [
              ["I", "Intensità, in Ampère (A)", "Atteggiamento"],
              ["R", "Resistenza, in Ohm (Ω)", "Attaccamento a un pensiero in una data circostanza"],
              ["E", "Voltaggio, forza elettromotrice, in Volt (V)", "Sentimenti ed emozioni, verso il sistema nervoso autonomo, motorio e sensoriale"]
            ] }]
          },
          {
            id: "uso-senza-conoscenze", titolo: "Uso del libro senza conoscenze specifiche", alias: ["diapason"], sotto: "Fiori, affermazioni, diapason", pag: "viii",
            info: ["Prima si cerca, nelle sezioni colorate del libro (in app: le coordinate e la sezione Emozioni), l'atteggiamento, l'emozione o la forma di pensiero in cui ci si identifica; poi si sceglie la correzione."],
            liste: [
              { titolo: "Fiori", items: [
                "Sopra ogni atteggiamento, emozione o forma di pensiero c'è il nome del fiore collegato.",
                "Mettere tre gocce dell'essenza sull'ombelico e picchiettare in senso orario (25 ripetizioni) per armonizzarla con il sistema di agopuntura."
              ] },
              { titolo: "Affermazioni", items: [
                "Comporre la prima affermazione con la parola «tramutare» e gli atteggiamenti, sentimenti o forme di pensiero in cui la persona si riconosce.",
                "Esempio, Scleranthus con «indecisione» ed «esitazione»: «Mi prendo la responsabilità dei miei atteggiamenti negativi e ora con gentilezza, cortesia, amore e dandomi sostegno scelgo di tramutare la mia indecisione ed esitazione in amore senza limiti».",
                "Ripetere ad alta voce la prima e la seconda affermazione («Mi impegno…») finché l'attaccamento o l'atteggiamento negativo cominciano a scomparire."
              ] },
              { titolo: "Diapason", items: [
                "Ogni meridiano ha un suono e un colore, e un diapason colorato che vibra con esso.",
                "Nella mano dominante il diapason del meridiano in cui si è trovato l'atteggiamento (stesso colore della sua pagina); nell'altra mano quello del meridiano a cui è associato il fiore. Ogni fiore è associato a 2 meridiani: si può scegliere quale diapason usare, o usarli entrambi.",
                "Colpirli fra loro con delicatezza (troppo forte li squilibra) e tenerli vicino alle mastoidi, dietro le orecchie, senza toccare il corpo, che ne altererebbe il suono. Le armoniche superiori dei due diapason cancellano anche gli atteggiamenti, i pensieri e i sentimenti più tenaci."
              ] }
            ]
          },
          {
            id: "come-agiscono-affermazioni", titolo: "Come agiscono le affermazioni", alias: ["tramutare"], sotto: "Tramutare, trasformare, trascendere, dissolvere", pag: "xi",
            info: [
              "Gli atteggiamenti che danno forma ai nostri comportamenti ci vengono trasmessi da antenati, genitori e da chi ci circonda, e si radicano negli anni: non è facile lasciarli andare, anche quando sappiamo che sono dannosi. Conviene non solo liberarsene ma neutralizzarne la trasmissione originaria e quelle successive. Se l'atteggiamento fosse un segnale radio, le quattro fasi lo tratterebbero così:"
            ],
            passi: [
              "Tramutare il comportamento: ruotarlo di 180°, lontano da dove era, verso l'amore senza limiti.",
              "Trasformare l'atteggiamento, come un trasformatore cambia il voltaggio: lo si aumenta abbastanza da neutralizzare la trasmissione originaria e anche quelle emesse in seguito durante la vita.",
              "Trascendere l'atteggiamento, mandandolo nell'universo a incontrare il segnale originale e le altre trasmissioni.",
              "Dissolvere l'atteggiamento: i passaggi precedenti l'hanno reso l'esatto contrario del segnale originale e il risultato è il silenzio. È stata appresa una lezione spirituale."
            ]
          }
        ]
      },
      {
        id: "tecniche", titolo: "Tecniche e informazioni",
        schede: [
          {
            id: "corso", titolo: "Il corso sugli atteggiamenti", sotto: "Materiale, obiettivo, termini", pag: "ix",
            voci: [
              ["Materiale", "Manuale degli Atteggiamenti con le Essenze, diapason, essenze floreali"],
              ["Obiettivo", "Trovare due punti d'allarme e collegarli ad atteggiamenti e forme di pensiero; trattare gli squilibri con affermazioni, diapason e/o essenze floreali"]
            ],
            liste: [{ titolo: "Termini usati nel corso", items: [
              "Essenze floreali, amore senza limiti, meridiani, punti d'allarme, meridiano oggetto, meridiano di riferimento",
              "Monitoraggio muscolare, agganciato, sganciato, muscolo indicatore, indicatore",
              "Circuito, biocomputer, immettere, cambio d'indicatore",
              "Modi digitali: modo dell'ologramma, modo del tempo",
              "Affermazioni: tramutare, trasformare, trascendere, dissolvere"
            ] }]
          },
          {
            id: "meridiani-punti-allarme", titolo: "Meridiani e punti d'allarme", sotto: "Le coordinate di uno squilibrio", pag: "x",
            info: [
              "La Fisiologia Applicata usa 14 meridiani: i 12 principali, doppi a destra e a sinistra e con il nome dell'organo associato, e i 2 accessori, Vaso Concezione e Vaso Governatore, sulla linea mediana. Sono divisi in 7 elementi, 2 meridiani per elemento.",
              "Con l'armonia l'energia fluisce liberamente; stress interni o esterni bloccano il flusso o lo distribuiscono in modo squilibrato e, se dura a lungo, il corpo non funziona bene.",
              "Ogni meridiano ha un punto d'allarme che dà informazioni sul suo stato energetico. Si usa una coppia di punti d'allarme: il primo indica il meridiano oggetto, dove sta lo squilibrio; il secondo, il meridiano di riferimento, indica quale dei 14 meridiani lo influenza. Insieme formano le coordinate che localizzano lo squilibrio in modo estremamente preciso."
            ]
          },
          {
            id: "monitoraggio-indicatore", titolo: "Monitoraggio muscolare e indicatore chiaro", alias: ["muscolo indicatore", "muscoli indicatori", "indicatore chiaro"], sotto: "Agganciato e sganciato", pag: "xii-xiii",
            info: [
              "Per tenere un arto fermo contro forze che variano il corpo usa gruppi di muscoli antagonisti e ne corregge la contrazione: è l'agganciamento. Per muoverlo rilassa i muscoli che tirano in una direzione e quelli opposti prendono il sopravvento: è lo sganciamento.",
              "Lo stress rende più difficile agganciare e sganciare: un muscolo che regge una leggera pressione non si aggancia in reazione a uno stress o a uno squilibrio, e si riaggancia quando lo stress è rimosso o lo squilibrio corretto. Un muscolo usato come indicatore per tutto il corpo è il muscolo indicatore.",
              "Per sapere se un meridiano è in squilibrio si tocca il suo punto d'allarme monitorando l'indicatore: se si sblocca c'è squilibrio, se resta bloccato no.",
              "Pressione leggera, circa un terzo della forza del muscolo, e attenzione al respiro del cliente (trattenerlo può agganciare il muscolo). Un muscolo indicatore stressato (un nodo, un dolore) può agganciarsi nascondendo uno squilibrio o sganciarsi mostrandone uno che non c'è: per questo serve un indicatore chiaro, che si aggancia e si sgancia liberamente insieme ai suoi antagonisti."
            ],
            passi: [
              "Monitorare il muscolo: se si sblocca non è un indicatore chiaro.",
              "Pizzicarne il ventre: un indicatore chiaro subito dopo non si aggancia. Per riportarlo alle condizioni iniziali allargarne il ventre (si risistema anche da solo dopo poco, specie se viene mosso).",
              "Monitorarlo nella direzione opposta, per controllare gli antagonisti (la dispensa: «se ora non si sgancia, non è un indicatore chiaro»).",
              "Allargarne il ventre (l'opposto del controllo precedente): dovrebbe sganciarsi. Se non succede il muscolo non si può usare come indicatore; per riequilibrarlo pizzicarne il ventre.",
              "Ripetere le quattro fasi sull'altro lato del corpo: i muscoli sono collegati in modo incrociato (nel cammino si usano entrambi i lati) e lo stress di un lato influenza direttamente il muscolo opposto."
            ]
          },
          {
            id: "circuito", titolo: "Il circuito", alias: ["circuito", "cambio d'indicatore", "cambio d’indicatore", "cambio di indicatore", "biocomputer"], sotto: "Immettere, trasferire, controllare e pulire", pag: "xiv-xvii",
            info: [
              "Il monitoraggio dà informazioni solo su ciò che accade in quel momento. Il circuito mantiene in memoria un'informazione nel «biocomputer» del cliente senza sforzo continuo: si può immagazzinare all'inizio della seduta un grosso stress (una situazione stressante, la pressione su una parte dolorante) e tenerlo lì.",
              "Si usano come circuito le articolazioni di anca e bocca. L'informazione entra solo mentre l'articolazione si apre e resta finché rimane aperta; quando si chiude l'informazione si cancella.",
              "Immettere: l'informazione va prima portata in superficie (toccando un punto d'allarme, tenendo un modo digitale, monitorando un muscolo, pensando a qualcosa di stressante…) e, mentre è in superficie, si divaricano le gambe. Un'altra persona può tenerla nel proprio circuito purché ci sia contatto fisico mentre entra. Richiudendo le gambe l'informazione si perde.",
              "Trasferire: se il cliente deve muoversi, il terapeuta divarica le gambe continuando a toccarlo e l'informazione passa nel proprio circuito; poi può essere ritrasferita al cliente.",
              "Aggiungere: un'informazione nuova cancellerebbe quella già nel circuito. Mentre la si porta in superficie il terapeuta, toccando il cliente, la immette nel proprio circuito: ci entrano sia l'informazione del cliente sia quella nuova. Questa operazione si chiama immettere.",
              "Effetto sull'indicatore: senza circuito l'indicatore si sgancia appena lo squilibrio emerge; con lo squilibrio nel circuito resta disattivato, il successivo squilibrio lo riaggancia, immesso anche quello resta bloccato, e così via. Con il circuito conta il cambio d'indicatore, non l'attivazione in sé: ogni nuova informazione evidenziata o immessa dà un cambio d'indicatore."
            ],
            liste: [
              { titolo: "Controllo del circuito (prima di usarlo: se è stressato distorce o perde le informazioni)", items: [
                "Trovare un indicatore chiaro, con le gambe unite.",
                "Allontanare una gamba e ricontrollare l'indicatore.",
                "Riportarla e allontanare l'altra; ricontrollare.",
                "Unire le gambe, poi divaricarle; ricontrollare.",
                "Per la mandibola: aprire bene la bocca e controllare l'indicatore.",
                "Se l'indicatore non si attiva e disattiva normalmente, il circuito non è libero."
              ] },
              { titolo: "Pulizia del circuito", items: [
                "Anca: massaggiare vigorosamente le spine iliache postero-superiori.",
                "Mandibola: massaggiare le protuberanze occipitali.",
                "Ricontrollare: se il circuito è ancora stressato non usarlo. Per immettere bastano due circuiti funzionanti."
              ] }
            ]
          },
          {
            id: "modi-digitali", titolo: "Modi digitali del corso", alias: ["modo del tempo", "modo dell'ologramma", "modo ologramma"], sotto: "Ologramma e Tempo", pag: "xviii",
            info: ["I modi digitali dicono come il terapeuta lavora con il cliente o che tipo di domande sta per fare. Si tengono durante il monitoraggio o si immettono nel circuito per tutta la sessione. Nel corso se ne usano due."],
            voci: [
              ["Modo dell'Ologramma", "Pollice sul dito medio, sulla nocca più vicina all'unghia, le altre dita tese. Si immette nel circuito all'inizio del trattamento: dice al corpo che si userà una procedura olografica, con due punti d'allarme che danno le coordinate."],
              ["Modo del Tempo", "Mano a pugno con il pollice sul dito medio fra la seconda e la terza nocca. Dice quante volte ripetere un'affermazione, quante volte suonare i diapason o per quanti minuti."]
            ],
            passi: [
              "Tenere il modo del Tempo e picchiettare sopra la ghiandola pineale (sulla fronte, al centro, sopra le sopracciglia).",
              "Dire «una volta» e monitorare l'indicatore.",
              "Dire «due volte» e rimonitorare.",
              "Continuare finché c'è un cambio d'indicatore: il numero (o il tempo) a cui cambia è la risposta."
            ]
          }
        ]
      },
      {
        id: "procedura", titolo: "Procedura",
        schede: [
          {
            id: "procedura", titolo: "Procedura degli atteggiamenti", sotto: "Due punti d'allarme · affermazioni, essenze, diapason", pag: "xix-xx",
            test: "Primo e secondo punto d'allarme in circuito: meridiano oggetto e meridiano di riferimento.",
            passi: [
              { t: "Procedura iniziale:", sub: [
                "Trovare un indicatore chiaro.",
                "Controllare (chiarire) il circuito.",
                "Mettere nel biocomputer la situazione o il problema su cui lavorare e immetterla nel circuito.",
                "Immettere nel circuito il modo dell'Ologramma."
              ] },
              { t: "Valutazione:", sub: [
                "Trovare il primo punto d'allarme e immetterlo nel circuito.",
                "Trovare il secondo punto d'allarme e immetterlo nel circuito."
              ] },
              "Correzione: scegliere quale forma o forme di correzione usare (atteggiamenti, essenze, diapason).",
              { t: "Atteggiamenti, fase 1:", sub: [
                "Trovare l'atteggiamento e la forma di pensiero o emozione.",
                "Discutere con il cliente in quali atteggiamenti, emozioni o forme di pensiero si identifica.",
                "Comporre l'affermazione con «tramutare» e gli atteggiamenti, emozioni o forme di pensiero in cui si identifica.",
                "Leggere entrambe le affermazioni e immetterle nel circuito.",
                "Con il modo del Tempo stabilire quante ripetizioni, quante volte al giorno e per quanti giorni usare l'affermazione."
              ] },
              { t: "Atteggiamenti, fase 2 (dopo che l'atteggiamento è stato tramutato):", sub: [
                "Comporre una nuova affermazione con «trasformare» invece di «tramutare».",
                "Far leggere al cliente l'affermazione ad alta voce e immetterla nel circuito.",
                "Con il modo del Tempo stabilire ripetizioni, volte al giorno e giorni.",
                "Ripetere il processo con «trascendere» e poi con «dissolvere»."
              ] },
              { t: "Essenze:", sub: [
                "Stabilire quale essenza floreale usare.",
                "Con il modo del Tempo stabilire quante gocce aggiungere alla soluzione (brandy o aceto).",
                "Stabilire se le gocce si useranno sul diapason, sull'ombelico o in altro modo."
              ] },
              { t: "Diapason:", sub: [
                "Trovare i diapason dei 2 punti d'allarme.",
                "Con le essenze: metterne una goccia su un diapason e spargerla con l'altro.",
                "Posizionati i diapason sull'ombelico, stabilire con il modo del Tempo quante volte suonarli insieme.",
                "Diapason del meridiano oggetto nella mano dominante del cliente, quello del meridiano di riferimento nell'altra (il terapeuta può reggerli e suonarli se il cliente non può).",
                "Farli colpire insieme con gentilezza, così che suonino entrambi chiaramente.",
                "Farli tenere dietro le orecchie, puntati verso le mastoidi, senza toccare il corpo.",
                "Ripetere per il numero di volte indicato."
              ] }
            ],
            appunti: ["La frase da comporre con verbo, «mi impegno» o «accetto» e la voce trovata si costruisce nella coordinata (sezioni Fiori/Atteggiamenti e Forme Pensiero) e si può registrare nella seduta."]
          }
        ]
      }
    ]
  });
})();
