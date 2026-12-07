// Una pagina per ogni attrazione del catalogo: /noleggio/[slug].
// Regola: niente misure, prezzi o dotazioni inventate. Dove un dato non è certo,
// il testo rimanda al preventivo (spazio, corrente e prezzo si confermano con una foto della location).

export type Attrazione = {
  slug: string
  nome: string
  immagine: string
  categoria: 'Toro meccanico' | 'Giostre' | 'Gonfiabili' | 'Giochi' | 'Food' | 'Strutture'
  titolo: string
  descrizione: string
  h1: string
  intro: string[]
  perChi: string[]
  puntiForti: string[]
  faq: { domanda: string; risposta: string }[]
  prezzoDa?: number
}

const faqZone = {
  domanda: 'In quali zone lo portate?',
  risposta:
    'Lavoriamo in tutta la Lombardia: Milano e hinterland, Monza e Brianza, Bergamo, Brescia, Como, Lecco, Varese, Lodi, Pavia, Cremona e Sondrio. Fuori regione su richiesta.',
}

const faqPrezzo = (cosa: string) => ({
  domanda: `Quanto costa noleggiare ${cosa}?`,
  risposta:
    'Il prezzo dipende da data, durata, distanza e tipo di evento. Scrivici città e data su WhatsApp: ti rispondiamo con disponibilità e prezzo, di solito entro 10-30 minuti.',
})

const faqSpazio = {
  domanda: 'Quanto spazio serve e serve la corrente?',
  risposta:
    'Dipende dalla location. Mandaci una foto o una piantina su WhatsApp e ti confermiamo subito spazio, accessi e alimentazione necessari.',
}

export const attrazioni: Attrazione[] = [
  {
    slug: 'mini-toro-meccanico',
    nome: 'Mini Toro Meccanico',
    immagine: '/catalog/mini-toro-meccanico.png',
    categoria: 'Toro meccanico',
    titolo: 'Noleggio Mini Toro Meccanico per bambini a Milano | FuturoEventi',
    descrizione:
      'Noleggio mini toro meccanico per bambini a Milano e in Lombardia: compleanni, feste di piazza ed eventi in famiglia. Movimenti lenti e sicuri, preventivo in 60 secondi.',
    h1: 'Noleggio mini toro meccanico per bambini a Milano e in Lombardia',
    intro: [
      'Il mini toro meccanico è la versione per i più piccoli del nostro toro: stessa scena, stesso tifo intorno, ma con movimenti pensati per i bambini.',
      'È l’attrazione giusta quando alla festa ci sono tanti bambini e vuoi un gioco che li tenga in fila e divertiti, mentre i genitori guardano e fanno video.',
    ],
    perChi: ['Compleanni e feste private', 'Feste di quartiere e oratori', 'Eventi aziendali con area bimbi', 'Sagre e fiere di paese'],
    puntiForti: [
      'Movimenti regolati sull’età dei bambini',
      'Si abbina bene al toro meccanico per gli adulti: due postazioni, nessuno escluso',
      'Montaggio e smontaggio a cura nostra',
    ],
    faq: [faqPrezzo('il mini toro meccanico'), faqSpazio, faqZone],
  },
  {
    slug: 'carosello',
    nome: 'Carosello',
    immagine: '/catalog/carosello.png',
    categoria: 'Giostre',
    titolo: 'Noleggio Carosello e Giostra a Cavalli a Milano | FuturoEventi',
    descrizione:
      'Noleggio carosello, la giostra a cavalli d’epoca, per eventi a Milano e in Lombardia: matrimoni, Natale in piazza, feste aziendali. Preventivo veloce su WhatsApp.',
    h1: 'Noleggio carosello: la giostra a cavalli per eventi a Milano e in Lombardia',
    intro: [
      'Il carosello è la giostra a cavalli che tutti riconoscono: luci, musica e cavalli che salgono e scendono. È l’attrazione più scenografica del nostro catalogo.',
      'Funziona con i bambini e con gli adulti, di giorno e soprattutto di sera, e trasforma una piazza o un giardino in un set fotografico.',
    ],
    perChi: ['Mercatini e Natale in piazza', 'Matrimoni ed eventi in villa', 'Inaugurazioni di negozi e centri commerciali', 'Feste aziendali per famiglie'],
    puntiForti: [
      'Effetto scenografico immediato, anche nelle foto',
      'Adatto a tutte le età',
      'Ideale per eventi di più giorni come i mercatini di Natale',
    ],
    faq: [faqPrezzo('il carosello'), faqSpazio, faqZone],
  },
  {
    slug: 'giostra-a-catene',
    nome: 'Giostra a Catene',
    immagine: '/catalog/giostra-catene.png',
    categoria: 'Giostre',
    titolo: 'Noleggio Giostra a Catene per eventi a Milano | FuturoEventi',
    descrizione:
      'Noleggio giostra a catene (seggiolini volanti) per feste di piazza, sagre ed eventi in Lombardia. Disponibilità e prezzo in pochi minuti su WhatsApp.',
    h1: 'Noleggio giostra a catene per feste, sagre ed eventi in Lombardia',
    intro: [
      'La giostra a catene, quella con i seggiolini che volano in cerchio, è un classico delle feste di paese che piace a tutte le generazioni.',
      'Porta in un evento l’atmosfera del luna park senza dover organizzare un luna park: una sola attrazione, forte e riconoscibile.',
    ],
    perChi: ['Sagre e feste patronali', 'Feste di piazza dei Comuni', 'Eventi aziendali all’aperto', 'Fiere ed eventi di quartiere'],
    puntiForti: ['Attira pubblico da lontano', 'Turni veloci, tanti giri per serata', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo('la giostra a catene'), faqSpazio, faqZone],
  },
  {
    slug: 'albero-di-natale-gigante',
    nome: 'Albero di Natale Gigante',
    immagine: '/catalog/albero-natale.png',
    categoria: 'Giostre',
    titolo: 'Noleggio Albero di Natale Gigante per eventi | FuturoEventi',
    descrizione:
      'Noleggio albero di Natale gigante per piazze, centri commerciali ed eventi natalizi a Milano e in Lombardia. Allestimento natalizio chiavi in mano su richiesta.',
    h1: 'Noleggio albero di Natale gigante per piazze ed eventi natalizi',
    intro: [
      'L’albero di Natale gigante è il centro di un allestimento natalizio: il punto dove la gente si ferma, si fotografa e torna.',
      'Si combina con il carosello e le altre attrazioni del catalogo per creare un villaggio di Natale completo in piazza, in un centro commerciale o in un’azienda.',
    ],
    perChi: ['Comuni e Pro Loco per il Natale in piazza', 'Centri commerciali', 'Feste aziendali di fine anno', 'Mercatini di Natale'],
    puntiForti: ['Punto foto naturale per tutto il periodo natalizio', 'Abbinabile a carosello e giostre natalizie', 'Allestimento e ritiro a cura nostra'],
    faq: [faqPrezzo("l'albero di Natale gigante"), faqSpazio, faqZone],
  },
  {
    slug: 'autoscontro',
    nome: 'Autoscontro',
    immagine: '/catalog/autoscontro.png',
    categoria: 'Giostre',
    titolo: 'Noleggio Autoscontro per eventi e feste a Milano | FuturoEventi',
    descrizione:
      'Noleggio autoscontro per feste, eventi aziendali e sagre a Milano e in Lombardia. L’attrazione da luna park che piace a grandi e piccoli. Preventivo su WhatsApp.',
    h1: 'Noleggio autoscontro per feste ed eventi a Milano e in Lombardia',
    intro: [
      'L’autoscontro è l’attrazione da luna park che mette d’accordo bambini, ragazzi e adulti: si sale, si ride, si rifà la fila.',
      'In un evento aziendale diventa una sfida tra colleghi; in una sagra è il punto dove si concentrano i ragazzi per tutta la sera.',
    ],
    perChi: ['Eventi aziendali e team building', 'Sagre e feste di paese', 'Feste private nei grandi spazi', 'Eventi per ragazzi e oratori'],
    puntiForti: ['Divertimento per tutte le età', 'Gioco di squadra e sfide tra colleghi', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo("l'autoscontro"), faqSpazio, faqZone],
  },
  {
    slug: 'scivolo-gonfiabile',
    nome: 'Scivolo Gonfiabile',
    immagine: '/catalog/scivolo-gonfiabile.png',
    categoria: 'Gonfiabili',
    titolo: 'Noleggio Scivolo Gonfiabile per feste a Milano | FuturoEventi',
    descrizione:
      'Noleggio scivolo gonfiabile per compleanni, feste di piazza ed eventi a Milano e in Lombardia. Consegna, montaggio e ritiro a cura nostra. Preventivo veloce.',
    h1: 'Noleggio scivolo gonfiabile per compleanni ed eventi in Lombardia',
    intro: [
      'Lo scivolo gonfiabile è il gioco che tiene occupati i bambini per ore: si sale, si scivola, si ricomincia.',
      'È la scelta più semplice per una festa all’aperto con tanti bambini: lo portiamo, lo montiamo e lo ritiriamo noi.',
    ],
    perChi: ['Compleanni', 'Feste di fine anno scolastico', 'Feste aziendali per famiglie', 'Sagre e feste di quartiere'],
    puntiForti: ['Adatto ai più piccoli', 'Grande capacità di gioco in poco spazio', 'Consegna e ritiro inclusi nel servizio'],
    faq: [faqPrezzo('lo scivolo gonfiabile'), faqSpazio, faqZone],
  },
  {
    slug: 'wipeout',
    nome: 'Wipeout',
    immagine: '/catalog/wipeout.png',
    categoria: 'Gonfiabili',
    titolo: 'Noleggio Wipeout gonfiabile per eventi a Milano | FuturoEventi',
    descrizione:
      'Noleggio Wipeout, il gioco gonfiabile con il braccio rotante da saltare, per eventi aziendali, feste e sagre in Lombardia. Sfida e risate garantite.',
    h1: 'Noleggio Wipeout gonfiabile per eventi aziendali e feste',
    intro: [
      'Il Wipeout è il gioco gonfiabile con il braccio che gira e va saltato: chi resta in piedi per ultimo vince.',
      'È uno dei giochi che fa più ridere chi guarda, ed è perfetto per gare a squadre e tornei durante un evento.',
    ],
    perChi: ['Team building aziendali', 'Feste di ragazzi e adulti', 'Sagre e feste di paese', 'Eventi sportivi e tornei'],
    puntiForti: ['Gioco a più giocatori contemporaneamente', 'Ottimo per tornei a eliminazione', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo('il Wipeout'), faqSpazio, faqZone],
  },
  {
    slug: 'calcio-saponato',
    nome: 'Arena Calcio Saponato',
    immagine: '/catalog/arena-calcio-saponato.png',
    categoria: 'Gonfiabili',
    titolo: 'Noleggio Calcio Saponato gonfiabile a Milano | FuturoEventi',
    descrizione:
      'Noleggio arena gonfiabile per calcio saponato: tornei, feste estive, eventi aziendali e sagre in Lombardia. Disponibilità e prezzo su WhatsApp.',
    h1: 'Noleggio arena gonfiabile per calcio saponato in Lombardia',
    intro: [
      'Il calcio saponato è la partita in cui nessuno sta in piedi: un campo gonfiabile, acqua e sapone, e due squadre che provano a segnare.',
      'È l’attrazione regina delle feste estive e dei tornei aziendali: si gioca, si guarda e si ride per tutto il pomeriggio.',
    ],
    perChi: ['Tornei estivi e oratori', 'Team building aziendali', 'Feste di paese e sagre', 'Addii al celibato e feste tra amici'],
    puntiForti: ['Gioco a squadre per tanti partecipanti', 'Perfetto per tornei a gironi', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo("l'arena per il calcio saponato"), faqSpazio, faqZone],
  },
  {
    slug: 'jumping',
    nome: 'Jumping',
    immagine: '/catalog/jumping.png',
    categoria: 'Gonfiabili',
    titolo: 'Noleggio Jumping (tappeti elastici) per eventi | FuturoEventi',
    descrizione:
      'Noleggio jumping con tappeti elastici per feste, sagre ed eventi a Milano e in Lombardia. Salti alti in sicurezza, preventivo in pochi minuti.',
    h1: 'Noleggio jumping per feste, sagre ed eventi in Lombardia',
    intro: [
      'Il jumping è l’attrazione dei salti: si sale sul tappeto elastico e si vola in alto, in sicurezza.',
      'È un gioco che piace ai bambini e ai ragazzi e che, come tutte le attrazioni da piazza, attira pubblico intorno.',
    ],
    perChi: ['Sagre e feste di piazza', 'Feste private nei grandi spazi', 'Eventi aziendali per famiglie', 'Fiere ed eventi sportivi'],
    puntiForti: ['Attrazione da piazza che attira pubblico', 'Adatto a bambini e ragazzi', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo('il jumping'), faqSpazio, faqZone],
  },
  {
    slug: 'surf-meccanico',
    nome: 'Surf Meccanico',
    immagine: '/catalog/surf-meccanico.png',
    categoria: 'Giochi',
    titolo: 'Noleggio Surf Meccanico per eventi a Milano | FuturoEventi',
    descrizione:
      'Noleggio surf meccanico per eventi aziendali, feste e beach party a Milano e in Lombardia. L’alternativa estiva al toro meccanico. Preventivo su WhatsApp.',
    h1: 'Noleggio surf meccanico per eventi e feste in Lombardia',
    intro: [
      'Il surf meccanico funziona come il toro meccanico, ma sulla tavola: equilibrio, cadute morbide e tanto tifo intorno.',
      'È l’attrazione ideale per feste estive, beach party ed eventi a tema mare, anche lontano dal mare.',
    ],
    perChi: ['Feste estive e beach party', 'Eventi aziendali e team building', 'Feste private', 'Eventi in discoteca e locali'],
    puntiForti: ['Sfida di equilibrio per tutte le età', 'Ottimo per gare e classifiche', 'Si abbina al toro meccanico'],
    faq: [faqPrezzo('il surf meccanico'), faqSpazio, faqZone],
  },
  {
    slug: 'pungiball',
    nome: 'Pungiball',
    immagine: '/catalog/pungiball.png',
    categoria: 'Giochi',
    titolo: 'Noleggio Pungiball (macchina dei pugni) per eventi | FuturoEventi',
    descrizione:
      'Noleggio pungiball, la macchina che misura la forza del pugno, per feste, sagre, eventi aziendali e locali a Milano e in Lombardia. Preventivo veloce.',
    h1: 'Noleggio pungiball per feste, eventi aziendali e sagre',
    intro: [
      'Il pungiball è la macchina che misura la forza del pugno: un colpo, un punteggio, e subito parte la sfida a chi fa di più.',
      'Occupa poco spazio ed è perfetto per creare una classifica durante la serata, con un premio finale per il più forte.',
    ],
    perChi: ['Eventi aziendali e fiere', 'Sagre e feste di paese', 'Feste private e addii al celibato', 'Locali e discoteche'],
    puntiForti: ['Poco ingombro', 'Classifica e premio finale per tenere alto l’interesse', 'Facile da abbinare ad altre attrazioni'],
    faq: [faqPrezzo('il pungiball'), faqSpazio, faqZone],
  },
  {
    slug: 'soccer-dart',
    nome: 'Soccer Dart',
    immagine: '/catalog/soccer-dart.png',
    categoria: 'Giochi',
    titolo: 'Noleggio Soccer Dart gonfiabile per eventi | FuturoEventi',
    descrizione:
      'Noleggio soccer dart, il bersaglio gonfiabile gigante da colpire con il pallone, per feste, tornei ed eventi in Lombardia. Disponibilità su WhatsApp.',
    h1: 'Noleggio soccer dart: le freccette giganti da giocare con i piedi',
    intro: [
      'Il soccer dart è un bersaglio gonfiabile gigante: si calcia il pallone e si prova a fare centro, come con le freccette.',
      'È un gioco semplice, che capiscono tutti in un secondo, ed è perfetto per sfide tra squadre e tornei veloci.',
    ],
    perChi: ['Feste e tornei di calcio', 'Eventi aziendali', 'Oratori e centri estivi', 'Sagre e fiere'],
    puntiForti: ['Regole immediate, gioca chiunque', 'Ottimo per gare a punti', 'Montaggio e smontaggio a cura nostra'],
    faq: [faqPrezzo('il soccer dart'), faqSpazio, faqZone],
  },
  {
    slug: 'pesca-delle-anatre',
    nome: "Pesca d'Anatre",
    immagine: '/catalog/pesca-anatre.png',
    categoria: 'Giochi',
    titolo: "Noleggio Pesca delle Anatre per feste ed eventi | FuturoEventi",
    descrizione:
      "Noleggio pesca delle anatre, il gioco classico del luna park, per feste di bambini, sagre ed eventi in Lombardia. Preventivo veloce su WhatsApp.",
    h1: "Noleggio pesca delle anatre per feste di bambini e sagre",
    intro: [
      "La pesca delle anatre è il gioco del luna park che tutti abbiamo fatto da bambini: si pesca un’anatra e si vince un premio.",
      'È adatta anche ai più piccoli, occupa poco spazio e rende una festa più ricca senza complicazioni.',
    ],
    perChi: ['Feste di compleanno', 'Sagre e feste di paese', 'Eventi per famiglie', 'Mercatini e feste di Natale'],
    puntiForti: ['Adatta ai più piccoli', 'Poco ingombro', 'Atmosfera da luna park'],
    faq: [faqPrezzo('la pesca delle anatre'), faqSpazio, faqZone],
  },
  {
    slug: 'carretto-dei-dolci',
    nome: 'Il Caretto Dolcezza',
    immagine: '/catalog/caretto-dolcezza.png',
    categoria: 'Food',
    titolo: 'Noleggio Carretto dei Dolci per feste ed eventi | FuturoEventi',
    descrizione:
      'Noleggio del Caretto Dolcezza, il carretto dei dolci per feste, matrimoni ed eventi a Milano e in Lombardia. Abbinabile a giostre e attrazioni.',
    h1: 'Noleggio carretto dei dolci per feste, matrimoni ed eventi',
    intro: [
      'Il Caretto Dolcezza è il carretto dei dolci da festa: un angolo goloso che completa l’allestimento di un evento.',
      'Si abbina alle giostre e ai gonfiabili per creare un’area per famiglie completa, con un solo fornitore.',
    ],
    perChi: ['Feste di compleanno', 'Matrimoni e comunioni', 'Eventi aziendali per famiglie', 'Sagre e mercatini'],
    puntiForti: ['Completa l’area giochi con un angolo dolci', 'Un solo fornitore per attrazioni e food', 'Dettagli del servizio nel preventivo'],
    faq: [faqPrezzo('il carretto dei dolci'), faqSpazio, faqZone],
  },
  {
    slug: 'gazebo-4x4',
    nome: 'Gazebo 4×4',
    immagine: '/catalog/gazebo-4x4.png',
    categoria: 'Strutture',
    titolo: 'Noleggio Gazebo 4x4 per eventi a Milano | FuturoEventi',
    descrizione:
      'Noleggio gazebo 4x4 per eventi, sagre, fiere e feste private a Milano e in Lombardia. Da solo o insieme alle attrazioni. Preventivo su WhatsApp.',
    h1: 'Noleggio gazebo 4×4 per eventi, sagre e feste',
    intro: [
      'Il gazebo 4×4 è la struttura che serve quasi sempre: per l’accoglienza, per un punto ristoro, per riparare un’attrazione dal sole o dalla pioggia leggera.',
      'Lo puoi noleggiare da solo o insieme alle nostre attrazioni, così hai un solo fornitore e un solo preventivo.',
    ],
    perChi: ['Sagre e fiere', 'Feste private in giardino', 'Eventi aziendali all’aperto', 'Punti informativi e stand'],
    puntiForti: ['Struttura versatile per ogni evento all’aperto', 'Abbinabile a tutte le attrazioni', 'Montaggio e ritiro a cura nostra'],
    faq: [faqPrezzo('il gazebo 4x4'), faqSpazio, faqZone],
  },
]

export function trovaAttrazione(slug: string) {
  return attrazioni.find((a) => a.slug === slug)
}
