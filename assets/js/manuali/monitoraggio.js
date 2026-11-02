/* Manuale «Monitoraggio Muscolare» — schede per manuali.js (formato descritto lì).
   Fonte: «Ologramma dei Sette Elementi — Manuale di Monitoraggio Muscolare»
   (Fisiologia Applicata), capitoli teorici. Le pagine per muscolo (origine,
   mani del terapeuta, monitoraggio in facilitazione e inibizione, raggio di
   movimento, NL e NV per posizione) sono già nella sezione Monitoraggio di
   ogni coordinata, come immagini.
   `pag` = numero di pagina stampato sul manuale (non quello del PDF). */
(function () {
  (window.MANUALI = window.MANUALI || []).push({
    id: "monitoraggio",
    titolo: "Monitoraggio Muscolare",
    breve: "Monitoraggio",
    sotto: "Ologramma dei Sette Elementi — la teoria",
    autore: "Fisiologia Applicata (Applied Physiology)",
    intro: [
      "I capitoli teorici del manuale: meridiani e Sette Elementi, come si monitora un muscolo, le 14 posizioni, le cellule a fuso, i riflessi neurolinfatici e neurovascolari, la nomenclatura anatomica.",
      "Le schede dei 16 muscoli (origine, posizione delle mani, monitoraggio in facilitazione e in inibizione, raggio di movimento, NL e NV per posizione) sono nella sezione Monitoraggio di ogni coordinata."
    ],
    capitoli: [
      {
        id: "basi", titolo: "Meridiani e Sette Elementi",
        schede: [
          {
            id: "introduzione", titolo: "Introduzione", sotto: "L'ologramma muscoli-meridiani", pag: "5",
            info: [
              "Tutta la kinesiologia riconosce che ogni muscolo ha una relazione con un organo e con un meridiano primario. Le ricerche dell'Istituto Internazionale di Fisiologia Applicata hanno mostrato che ogni muscolo ha anche connessioni secondarie con ogni altro meridiano del corpo.",
              "Meridiani e muscoli formano un ologramma, in cui ogni parte contiene tutti gli aspetti dell'intero: ogni meridiano è influenzato da tutti gli altri (ologramma energetico) e ogni muscolo dà informazioni non solo sul suo meridiano primario ma su tutti gli altri, mettendo in comunicazione l'ologramma energetico con quello fisico, il corpo.",
              "In queste interconnessioni si trovano i «modelli trattenenti stress», stress trattenuti in profondità nell'essere. La maggior parte delle persone vive in vari stati di «squilibrio equilibrato»: compensa con successo gli stress della propria vita. Le malattie sono l'accumulo di questi stati di compensazione rimasti bloccati negli organi e nei tessuti.",
              "Il corso insegna a leggere nell'ologramma del corpo questi modelli trattenenti stress e a usare alcune procedure di base per iniziare a sbloccarli."
            ]
          },
          {
            id: "meridiani-sette-elementi", titolo: "Meridiani e Sette Elementi", alias: ["Sette Elementi", "7 Elementi"], sotto: "14 meridiani · yin e yang", pag: "6, 19",
            info: [
              "I meridiani sono i canali in cui scorre il flusso continuo di energia del corpo; gli antichi cinesi scoprirono che ognuno è collegato a un organo. La Fisiologia Applicata usa 14 meridiani: i 12 principali, doppi (12 a destra e 12 a sinistra), e i 2 complementari, Vaso Concezione e Vaso Governatore, sulla linea mediana.",
              "Se c'è armonia l'energia scorre liberamente nei meridiani e da un meridiano all'altro. Stress interni ed esterni possono bloccarne il flusso o distribuirla in modo non equo per un certo tempo, e il corpo funziona male e si ammala. Le tecniche del manuale servono a localizzare e correggere questi squilibri.",
              "La medicina cinese riconosceva 5 elementi (fuoco, terra, metallo, acqua, legno), ognuno con 2 meridiani tranne il fuoco, che ne aveva 4, e le regole della «Legge dei 5 Elementi». Riconosceva anche i 2 meridiani extra, Vaso Concezione e Vaso Governatore, come elemento separato. Fonti esoteriche meno note dividono i 4 meridiani del fuoco in fuoco sovrano e fuoco ministeriale: nasce così il Sistema dei 7 Elementi usato dalla Fisiologia Applicata.",
              "Yin, «il lato ombroso del pendio», è la realtà nascosta, l'informazione interna (la radice, il buio, il femminile): sono yin gli organi profondi che lavorano di continuo (Cuore, Pericardio, Polmoni, Milza, Reni, Fegato). Yang, «il lato soleggiato», è la realtà visibile, l'informazione esposta (i rami, la luce, il maschile): sono yang gli organi che lavorano a intermittenza (Intestino Crasso e Tenue, Stomaco, Vescica, Vescica Biliare, Tiroide). Sono termini relativi: il tronco è yang rispetto alle radici ma yin rispetto alle foglie."
            ],
            tabelle: [{ titolo: "Tabella riassuntiva (pag. 19)", col: ["Elemento", "Meridiano", "Organo", "Muscolo", "Colore", "Yin/Yang"], righe: [
              ["Aria", "Vaso Concezione", "Cervello", "Sovraspinato", "Nero", "Yin"],
              ["Aria", "Vaso Governatore", "Midollo spinale", "Grande Rotondo", "Bianco", "Yang"],
              ["Terra", "Stomaco", "Stomaco", "Gran Pettorale Clavicolare", "Giallo chiaro", "Yang"],
              ["Terra", "Milza", "Pancreas · Milza", "Gran Dorsale · Trapezio Medio", "Giallo scuro", "Yin"],
              ["Fuoco", "Cuore", "Cuore", "Sottoscapolare", "Rosso scuro", "Yin"],
              ["Fuoco", "Intestino Tenue", "Intestino Tenue", "Quadricipite", "Rosso chiaro", "Yang"],
              ["Acqua", "Vescica", "Vescica", "Tibiale Anteriore", "Viola chiaro", "Yang"],
              ["Acqua", "Rene", "Rene", "Psoas", "Viola scuro", "Yin"],
              ["Fuoco Etere", "Maestro del Cuore", "Circolazione · organi riproduttivi", "Medio Gluteo", "Arancione scuro", "Yin"],
              ["Fuoco Etere", "Triplice Riscaldatore", "Tiroide · Surrenali", "Piccolo Rotondo · Sartorio", "Arancione chiaro", "Yang"],
              ["Legno", "Vescica Biliare", "Vescica Biliare", "Deltoide Anteriore", "Verde chiaro", "Yang"],
              ["Legno", "Fegato", "Fegato", "Romboide", "Verde scuro", "Yin"],
              ["Metallo", "Polmone", "Polmone", "Deltoide Medio", "Blu scuro", "Yin"],
              ["Metallo", "Intestino Crasso", "Intestino Crasso", "Tensore Fascia Lata", "Blu chiaro", "Yang"]
            ] }],
            appunti: ["Nell'indice del manuale il muscolo del Fegato è il gran pettorale sternale; la tabella riassuntiva e la scheda del muscolo usano il Romboide, come l'app."]
          }
        ]
      },
      {
        id: "monitoraggio", titolo: "Il monitoraggio muscolare",
        schede: [
          {
            id: "monitoraggio-muscolare", titolo: "Il monitoraggio muscolare", alias: ["monitoraggio muscolare", "omeo-sta-stress", "iperfacilitato", "ipofacilitato", "iperinibito", "ipoinibito"], sotto: "Facilitazione, inibizione e i 7 stati di stress", pag: "7-8",
            info: [
              "Negli anni '60 il chiropratico George Goodheart scoprì che i meridiani sono associati anche a muscoli specifici, e testandoli otteneva informazioni sui meridiani. La Fisiologia Applicata ha sviluppato la tecnica nel monitoraggio muscolare: il muscolo non si testa per la sua forza o debolezza, ma si monitora per avere informazioni sul sistema energetico di tutto il corpo.",
              "Per tenere un arto in una posizione contro forze che cambiano, il corpo usa gruppi di muscoli antagonisti e corregge la loro forza di contrazione perché le forze combinate si oppongano esattamente a quella applicata: è l'attivamento. Per muovere l'arto facilita i muscoli che tirano in una direzione e inibisce quelli opposti: è il disattivamento. Nel sollevare il braccio il deltoide anteriore è l'agonista (movente primario), i muscoli che lo abbassano sono gli antagonisti.",
              "Gli squilibri del sistema di agopuntura interferiscono con attivamento e disattivamento, e il monitoraggio li rivela attraverso il muscolo associato al meridiano. Un muscolo bilanciato è in omeo-sta-stress: lo stress non è né troppo né troppo poco (una persona senza alcuno stress sarebbe letargica).",
              "Pressione leggera: circa un terzo della forza che il muscolo può esercitare. Con una forza maggiore il muscolo viene sopraffatto o altri muscoli aiutano l'agonista, e l'informazione è inattendibile. Attenzione al respiro del cliente: un muscolo può attivarsi perché si trattiene il respiro."
            ],
            passi: [
              { t: "Facilitazione: muscolo nella contrazione ottimale (contratto, senza sforzo), leggera forza contro l'azione muscolare.", sub: ["Si attiva subito: facilitazione sufficiente.", "Si sgancia: ipofacilitazione."] },
              { t: "Inibizione: muscolo nell'estensione ottimale (senza che gli antagonisti si sforzino), leggera forza nella stessa direzione dell'azione muscolare.", sub: ["Si attiva subito: inibizione sufficiente.", "Non riesce a rispondere (disattivato): l'antagonista è troppo inibito, iperinibizione."] },
              { t: "Capacità di disattivarsi: di nuovo in contrazione ottimale, pizzicare il ventre del muscolo (avvicina le cellule a fuso) e monitorare.", sub: ["Si sblocca: normale.", "Resta attivo: iperfacilitazione. Allungare il ventre per riagganciarlo, o dargli il tempo di riagganciarsi da solo."] },
              { t: "In estensione ottimale, allungare le cellule a fuso e monitorare: dovrebbe disattivare gli antagonisti.", sub: ["Se non avviene, gli antagonisti non sono abbastanza inibiti: ipoinibizione."] }
            ],
            tabelle: [{ titolo: "I 7 stati di stress del muscolo", col: ["Stato", "Come si riconosce"], righe: [
              ["Omeo-sta-stress", "Si attiva e si disattiva normalmente in contrazione e in estensione"],
              ["Ipofacilitazione", "Si sgancia in contrazione ottimale"],
              ["Iperinibizione", "Si disattiva in estensione ottimale"],
              ["Iperfacilitazione", "Non si disattiva dopo il pizzicamento delle cellule a fuso"],
              ["Ipoinibizione", "Gli antagonisti non si disattivano dopo l'allungamento delle cellule a fuso"],
              ["Nessuna facilitazione", "Nessuna attività in contrazione (muscolo paralizzato)"],
              ["Nessuna inibizione", "Nessuna attività in estensione"]
            ] }]
          },
          {
            id: "quattordici-posizioni", titolo: "Le 14 posizioni", alias: ["meridiano oggetto", "meridiano di riferimento", "meridiani di riferimento", "14 posizioni"], sotto: "Meridiano oggetto e meridiano di riferimento", pag: "9-10",
            info: [
              "Gli antichi agopuntori sapevano che un meridiano influenza tutti gli altri. Anche il muscolo è influenzato non solo dal suo meridiano ma da tutti: monitorandolo in posizioni diverse si ottengono informazioni sull'equilibrio energetico fra i meridiani.",
              "Il raggio di movimento del muscolo si divide in 7 segmenti, uno per elemento; monitorando in 2 direzioni (dalla contrazione all'estensione e viceversa) si hanno 14 posizioni, una per meridiano. La posizione 1 è l'inizio del primo segmento, con il muscolo nella contrazione ottimale; poi 2, 3… fino alla 7. Nel movimento di ritorno la fine del settimo segmento è la posizione 8; la 9 parte con l'arto nella stessa posizione della 7, ma la forza di monitoraggio va nella direzione opposta.",
              "Il meridiano a cui il muscolo è associato è il meridiano oggetto; ogni posizione rappresenta l'influenza di un altro meridiano, il meridiano di riferimento. La posizione 1 corrisponde al meridiano oggetto stesso."
            ],
            passi: [
              "Come trovare il meridiano di riferimento di ogni posizione (non indispensabile nella pratica: le posizioni di ogni muscolo sono già nelle coordinate). Il diagramma dei Sette Elementi ha nel cerchio interno i meridiani yin, in quello esterno gli yang.",
              "Posizionare l'elemento Aria (VC e VG) in senso antiorario rispetto al meridiano oggetto; se l'oggetto è proprio l'Aria, metterla fra Fuoco e Fuoco Etere.",
              "Partendo dal meridiano oggetto, girare in senso orario sul cerchio interno se l'oggetto è yin, su quello esterno se è yang.",
              "Completato il primo cerchio passare all'altro, muovendosi in senso antiorario."
            ],
            tabelle: [{ titolo: "Esempio: Romboide (meridiano oggetto Fegato)", col: ["Posizione", "Meridiano di riferimento"], righe: [
              ["1", "Fegato"], ["2", "Cuore"], ["3", "Maestro del Cuore"], ["4", "Milza"], ["5", "Polmone"], ["6", "Rene"], ["7", "Vaso Concezione"],
              ["8", "Vaso Governatore"], ["9", "Vescica"], ["10", "Intestino Crasso"], ["11", "Stomaco"], ["12", "Triplice Riscaldatore"], ["13", "Intestino Tenue"], ["14", "Vescica Biliare"]
            ] }],
            liste: [{ titolo: "Il diagramma dei Sette Elementi (yin / yang)", items: [
              "Aria: Vaso Concezione / Vaso Governatore",
              "Fuoco: Cuore / Intestino Tenue",
              "Fuoco Etere: Maestro del Cuore / Triplice Riscaldatore",
              "Terra: Milza-Pancreas / Stomaco",
              "Metallo: Polmone / Intestino Crasso",
              "Acqua: Rene / Vescica",
              "Legno: Fegato / Vescica Biliare"
            ] }]
          },
          {
            id: "cellule-a-fuso", titolo: "Le cellule a fuso", alias: ["cellule a fuso", "cellula a fuso", "fusi neuromuscolari", "tecnica jamming"], sotto: "Pizzicamento, allungamento, tecnica jamming", pag: "11-13",
            info: [
              "Le cellule a fuso sono gruppi di cellule dentro il muscolo che ne percepiscono la lunghezza e i cambiamenti di lunghezza, e mandano l'informazione al sistema nervoso centrale, che corregge la forza di contrazione.",
              "Il secchio di sassi: chi regge a braccio teso un secchio usa esattamente la forza del suo peso. Se si aggiunge un sasso il braccio scende, i muscoli e le loro cellule a fuso si allungano: il sistema nervoso legge un aumento della forza esterna, facilita i muscoli che reggono e inibisce gli antagonisti; il braccio scende un poco e si blocca. Se il manico si stacca il braccio scatta in alto, i muscoli e i fusi si accorciano: il sistema nervoso smette di facilitarli e di inibire gli antagonisti, e il movimento si ferma. Tutto in una frazione di secondo.",
              "Avvicinare le cellule a fuso le accorcia («il manico si stacca»): il muscolo si rilassa e, monitorato, si disattiva perché il sistema nervoso si aspetta meno forza. Allungarle fa credere che sia stato aggiunto peso: il muscolo viene facilitato e si attiva. Sugli antagonisti l'effetto è opposto: avvicinare i fusi dell'agonista aggancia gli antagonisti, allungarli li disattiva.",
              "Tecnica jamming: quando i fusi non si possono pizzicare o allungare (muscolo profondo, o non si sa dove sia) si accorcia o si allunga tutto il muscolo."
            ],
            tabelle: [{ titolo: "Effetti della stimolazione delle cellule a fuso", col: ["Tecnica", "Come si fa", "Effetto atteso", "Se non avviene"], righe: [
              ["Pizzicamento", "Dita leggermente separate al centro del ventre muscolare, pressione dei due pollici insieme in direzione centripeta", "Disattiva l'agonista, attiva gli antagonisti", "Non si disattiva dalla contrazione all'estensione: iperfacilitato. Non si attiva dall'estensione alla contrazione: iperinibito"],
              ["Allungamento", "Le dita premono il ventre del muscolo in direzione centrifuga, allargandolo", "Attiva l'agonista, disattiva gli antagonisti", "Non si attiva dalla contrazione all'estensione: ipofacilitato. Non si disattiva dall'estensione alla contrazione: ipoinibito"]
            ] }],
            liste: [{ titolo: "Tecnica jamming", items: [
              "Accorciare (disattivare l'agonista o attivare gli antagonisti): muscolo in posizione 1, dargli una piccola spinta perché si contragga, nella direzione opposta a quella del monitoraggio della posizione 1.",
              "Allungare (attivare l'agonista o disattivare gli antagonisti): muscolo in posizione 8, dargli una piccola spinta perché si allunghi, nella direzione opposta a quella del monitoraggio della posizione 8."
            ] }]
          }
        ]
      },
      {
        id: "riflessi", titolo: "Riflessi neurolinfatici e neurovascolari",
        schede: [
          {
            id: "neurolinfatici", titolo: "Riflessi neurolinfatici", alias: ["neurolinfatici", "neuro-linfatici", "punti neurolinfatici", "Chapman"], sotto: "Chapman · Goodheart", pag: "14",
            info: [
              "Negli anni '30 Frank Chapman scoprì punti riflessi che migliorano il drenaggio linfatico di organi e tessuti specifici; li stimolava massaggiandoli profondamente. Negli anni '60 Goodheart li riscoprì, li collegò agli organi e ai muscoli e li chiamò punti neurolinfatici: con essi correggeva gli squilibri di muscoli e meridiani.",
              "La Fisiologia Applicata descrive uno squilibrio con 2 meridiani, quindi usa 2 gruppi di punti neurolinfatici."
            ],
            passi: [
              "Trovato un muscolo squilibrato in una posizione: il cliente massaggia i neurolinfatici del meridiano oggetto, il terapeuta quelli del meridiano di riferimento.",
              "Punti anteriori se il muscolo è iperfacilitato o ipoinibito (non si disattiva nella posizione); punti posteriori se è ipofacilitato o iperinibito (non si attiva).",
              "Se il cliente non raggiunge i punti (per esempio sulla schiena), il terapeuta massaggia entrambi i gruppi e il cliente tiene il braccio del terapeuta che massaggia i punti del meridiano oggetto.",
              "Squilibrio in posizione 1 (oggetto e riferimento coincidono): cliente e terapeuta massaggiano entrambi gli stessi punti."
            ],
            voci: [["Esempio", "Sovraspinato iperfacilitato in posizione 3: il cliente massaggia i NL anteriori del Vaso Concezione (meridiano oggetto), il terapeuta quelli della Milza (posizione 3 del sovraspinato)."]]
          },
          {
            id: "neurovascolari", titolo: "Riflessi neurovascolari", alias: ["neurovascolari", "neuro-vascolari", "punti neurovascolari", "Bennett"], sotto: "Bennett · Goodheart", pag: "15",
            info: [
              "Negli anni '30 Terrence Bennett collegò punti della testa e della parte anteriore del corpo al flusso di sangue verso organi e ghiandole. Con una tintura radiopaca e il fluoroscopio vide che una leggera pressione con debole trazione aumentava il flusso negli organi corrispondenti; sotto le dita si sentono pulsazioni a 70-74 battiti al minuto, indipendenti dal ritmo cardiaco. Goodheart li chiamò punti neurovascolari e li associò ai muscoli."
            ],
            passi: [
              "Leggera pressione e trazione delicata per un tempo fra 20 secondi e 5 minuti o più, finché le pulsazioni non sono regolari e ritmiche.",
              "Se non si sentono pulsazioni, tirare leggermente il tessuto in diverse direzioni finché non si trova quella giusta.",
              "Per capire se il tempo è sufficiente si può controllare, monitorando il muscolo, un cambiamento nella respirazione.",
              "Sempre in coppia: il cliente tiene i NV del meridiano oggetto, il terapeuta quelli del meridiano di riferimento. In posizione 1 entrambi tengono gli stessi punti."
            ],
            voci: [["Esempio", "Gran pettorale clavicolare destro che non si attiva in posizione 5: il cliente tiene i NV dello Stomaco (oggetto), il terapeuta quelli dell'Intestino Tenue (riferimento)."]]
          }
        ]
      },
      {
        id: "nomenclatura", titolo: "Nomenclatura anatomica",
        schede: [
          {
            id: "nomenclatura-posizioni", titolo: "Nomenclatura delle posizioni", pag: "16",
            voci: [
              ["Prossimale / distale", "Vicino al centro del corpo / lontano da esso: la spalla è prossimale al gomito, la mano è distale."],
              ["Laterale / mediale", "Di lato / verso il centro: il lato sinistro della gamba sinistra è laterale, il destro mediale."],
              ["Anteriore / posteriore", "Lato frontale / lato dietro (anche ventrale e dorsale)."],
              ["Craniale / caudale", "Verso la testa / verso il sacro: il collo è craniale rispetto al torace, la pancia è caudale."]
            ]
          },
          {
            id: "nomenclatura-movimenti", titolo: "Nomenclatura dei movimenti", pag: "17-18",
            voci: [
              ["Posizione anatomica", "Diritta, in piedi o sdraiata: piedi dritti in avanti, braccia distese lungo il corpo, palmi rivolti in avanti."],
              ["Flessione / estensione", "Nelle articolazioni mobili (gomiti, ginocchia, dita) piegare / raddrizzare."],
              ["Spalla", "Flessione: il braccio va in avanti e in alto fino vicino alla testa. Estensione: il braccio va indietro."],
              ["Anca", "Flessione: sollevare il ginocchio. Estensione: portare la gamba indietro."],
              ["Collo e tronco", "Flessione in avanti (mento sul torace, piegarsi in avanti); estensione all'indietro (guardare il cielo); piegarsi di lato è la flessione laterale."],
              ["Piede", "Solo flessione: dita verso il basso è flessione plantare, verso l'alto flessione dorsale."],
              ["Abduzione / adduzione", "Lontano dalla / verso la linea mediana. Abdurre il braccio è alzarlo lateralmente fino alla testa; con il braccio flesso a 90° è portarlo di lato. Addurre è riportare l'arto in posizione anatomica."],
              ["Rotazione", "Si guarda cosa fa la superficie anteriore: guardare sopra la spalla sinistra è rotazione della testa a sinistra. Negli arti: rotazione mediale se la superficie anteriore va verso il centro, laterale se se ne allontana."]
            ]
          }
        ]
      }
    ]
  });
})();
