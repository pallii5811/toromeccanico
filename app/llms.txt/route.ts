import { attrazioni } from '../../data/attrazioni'
import { copy } from '../../copy'
import { BASE_URL, ZONE } from '../../lib/seo'

// Riassunto del sito per i modelli linguistici (standard llms.txt).
export const dynamic = 'force-static'

export function GET() {
  const righe = [
    '# FuturoEventi',
    '',
    '> Noleggio di toro meccanico, giostre, gonfiabili e attrazioni per eventi aziendali, Comuni, sagre e feste private in Lombardia. Trasporto, montaggio e smontaggio inclusi.',
    '',
    `- Zone servite: ${ZONE.join(', ')}. Fuori regione su richiesta.`,
    `- Contatti: telefono e WhatsApp ${copy.contact.phone}, email ${copy.contact.email}.`,
    '- Prezzi: toro meccanico da 400 euro (pacchetto Standard, 4 ore, operatore incluso), pacchetto Pro da 600 euro (5 ore, musica e tornei), Corporate su preventivo. Altre attrazioni: prezzo su richiesta in base a data, durata e distanza.',
    '- Preventivo: si scrive città, data e tipo di evento su WhatsApp; risposta di solito entro 10-30 minuti.',
    '',
    '## Pagine principali',
    '',
    `- [Home: noleggio giostre, gonfiabili e attrazioni](${BASE_URL}/): catalogo completo e domande frequenti`,
    `- [Noleggio toro meccanico e Last Man Standing](${BASE_URL}/toro-meccanico): pacchetti, prezzi, sicurezza, spazio e corrente necessari`,
    '',
    '## Attrazioni a noleggio',
    '',
    ...attrazioni.map((a) => `- [Noleggio ${a.nome}](${BASE_URL}/noleggio/${a.slug}): ${a.descrizione}`),
    '',
  ]
  return new Response(righe.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
