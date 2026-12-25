/**
 * Mails de commande (envoyés par app/api/webhook avec Resend).
 * Fonctions pures : une commande en entrée, { subject, html, text } en sortie.
 * Français sobre, rien que les promesses du site ; le délai vient de lib/dates.ts.
 *
 * Imports relatifs (pas « @/ ») : ce fichier est aussi compilé seul pour le tester.
 */
import { PAPER_ORDER } from '../data/impression'
import { CONTACT_EMAIL, SHIP_COUNTRIES } from '../data/site'
import { shipDays } from './dates'
import { SITE_URL } from './seo'

export interface OrderLine {
  /** « Hubb · L’amour » */
  name: string
  /** « Noyer », « Bois naturel », « Sans cadre » pour une affiche (ou le choix d'une ancienne commande) */
  wood: string
  /** « Cadre noyer · 30 × 40 cm » (vide pour une ancienne commande) */
  detail: string
  quantity: number
  /** Prix d'un article, avant remise, en centimes */
  unitCents: number
  /** Quantité × prix, avant remise, en centimes */
  totalCents: number
  /** Affiche sans cadre : ses dossiers d'impression. Absent pour un tableau encadré. */
  print?: string[]
}

export interface Order {
  /** Référence courte donnée au client (fin de l'identifiant Stripe) */
  ref: string
  sessionId: string
  /** Paiement Stripe (pi_…), pour le lien vers le tableau de bord */
  paymentId: string | null
  /** « 17/12/2026 14:32 » (heure de Paris) */
  date: string
  customer: { name: string | null; email: string | null; phone: string | null }
  /** Adresse de livraison, une ligne par élément, pays en toutes lettres */
  address: string[]
  /** null : détail indisponible (voir Stripe) */
  lines: OrderLine[] | null
  subtotalCents: number | null
  discountCents: number
  /** Nom de la remise dans Stripe (« Remise dès 2 articles, -10 % », code HURUF10…) */
  discountLabel: string | null
  totalCents: number | null
}

export interface Email {
  subject: string
  html: string
  text: string
}

/* ── Outils ── */

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Détail d'un article en HTML, sans coupure au milieu de « 30 × 40 cm » */
const detailHtml = (s: string) => esc(s).replace(/(\d+) × (\d+) cm/g, '$1&nbsp;×&nbsp;$2&nbsp;cm')

/** 3499 → « 34,99 € » */
export const euros = (cents: number) => `${(cents / 100).toFixed(2).replace('.', ',')} €`
const eurosHtml = (cents: number) => esc(euros(cents)).replace(' €', '&nbsp;€')

/** Pays acceptés au paiement, en toutes lettres */
const COUNTRY: Record<string, string> = SHIP_COUNTRIES
export const countryName = (code: string | null | undefined) => (code ? COUNTRY[code] ?? code : '')

const C = {
  ink: '#1C3A2B',
  text: '#18211C',
  text2: '#56625B',
  line: '#E7E1D7',
  sand: '#F7F0E6',
  page: '#F4F1EC',
}
const SANS = "Helvetica, Arial, sans-serif"
const SERIF = "Georgia, 'Times New Roman', serif"

/** Mise en page commune : bandeau avec le nom, contenu, pied de page. */
function layout(body: string, foot: string) {
  return `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Hurûf Paris</title></head>
<body style="margin:0;padding:0;background:${C.page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${C.line};">
<tr><td style="padding:24px 28px;border-bottom:1px solid ${C.line};font-family:${SERIF};font-size:24px;color:${C.ink};">Hurûf Paris</td></tr>
<tr><td style="padding:28px;font-family:${SANS};font-size:15px;line-height:1.55;color:${C.text};">${body}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid ${C.line};font-family:${SANS};font-size:12px;line-height:1.5;color:${C.text2};">${foot}</td></tr>
</table>
</td></tr></table>
</body>
</html>`
}

const label = (t: string) =>
  `<p style="margin:0 0 8px;font-family:${SANS};font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${C.text2};">${esc(t)}</p>`

const h1 = (t: string) =>
  `<h1 style="margin:0 0 12px;font-family:${SERIF};font-size:26px;line-height:1.2;font-weight:normal;color:${C.ink};">${esc(t)}</h1>`

const p = (html: string, extra = '') => `<p style="margin:0 0 14px;${extra}">${html}</p>`

const box = (html: string) =>
  `<div style="background:${C.sand};padding:16px 18px;margin:0 0 20px;">${html}</div>`

/** Les mots justes selon la commande : des tableaux encadrés, des affiches sans cadre, ou les deux */
function words(lines: OrderLine[] | null) {
  const posters = Boolean(lines?.some((l) => l.print))
  const framed = !lines?.length || lines.some((l) => !l.print)
  if (posters && framed)
    return {
      made: 'Tout est imprimé en haute définition chez un imprimeur professionnel. Les tableaux arrivent dans leur cadre, les affiches sans cadre.',
      sent: `Les affiches sont imprimées à la commande : tout part ensemble, sous ${shipDays(true)}.`,
      item: 'un article',
      like: 'Votre commande vous plaît ?',
      liked: 'si votre commande est bien arrivée et qu’elle vous plaît',
      again: 'Revoir la boutique',
      path: 'boutique',
    }
  if (posters)
    return {
      made: 'Chaque affiche est imprimée en haute définition sur un papier photo mat, en France. Elle arrive sans cadre.',
      sent: `Votre commande est imprimée pour vous, puis expédiée sous ${shipDays(true)}.`,
      item: 'une affiche',
      like: 'Votre affiche vous plaît ?',
      liked: 'si votre commande est bien arrivée et que l’affiche vous plaît',
      again: 'Revoir les affiches',
      path: 'affiches',
    }
  return {
    made: 'Chaque tableau est imprimé en haute définition chez un imprimeur professionnel, puis mis dans son cadre.',
    sent: `Votre commande est expédiée sous ${shipDays(false)}.`,
    item: 'un tableau',
    like: 'Votre tableau vous plaît ?',
    liked: 'si votre commande est bien arrivée et que le tableau vous plaît',
    again: 'Revoir les tableaux',
    path: 'boutique',
  }
}

const contactHtml = `Une question&nbsp;? Répondez à cet email ou écrivez à <a href="mailto:${CONTACT_EMAIL}" style="color:${C.ink};">${CONTACT_EMAIL}</a>.`

/** Lignes de la commande et totaux, pour le client */
function recapHtml(o: Order) {
  if (!o.lines) {
    return p(`Montant payé&nbsp;: <b>${o.totalCents !== null ? eurosHtml(o.totalCents) : 'voir le reçu de paiement'}</b>`)
  }
  const td = `padding:10px 0;border-bottom:1px solid ${C.line};vertical-align:top;`
  const rows = o.lines
    .map(
      (l) => `<tr>
<td style="${td}"><b>${esc(l.name)}</b>${l.detail ? `<br><span style="color:${C.text2};font-size:13px;">${detailHtml(l.detail)}</span>` : ''}</td>
<td style="${td}text-align:center;white-space:nowrap;">${l.quantity}</td>
<td style="${td}text-align:right;white-space:nowrap;">${eurosHtml(l.totalCents)}</td>
</tr>`
    )
    .join('')
  const tot = (t: string, v: string, strong = false) =>
    `<tr><td colspan="2" style="padding:6px 0;${strong ? 'font-weight:bold;font-size:16px;' : ''}">${t}</td><td style="padding:6px 0;text-align:right;white-space:nowrap;${strong ? 'font-weight:bold;font-size:16px;' : ''}">${v}</td></tr>`
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 20px;font-family:${SANS};font-size:15px;color:${C.text};">
<tr><th align="left" style="padding:0 0 6px;font-size:12px;font-weight:normal;color:${C.text2};">Article</th><th style="padding:0 0 6px;font-size:12px;font-weight:normal;color:${C.text2};">Qté</th><th align="right" style="padding:0 0 6px;font-size:12px;font-weight:normal;color:${C.text2};">Prix</th></tr>
${rows}
${o.subtotalCents !== null ? tot('Sous-total', eurosHtml(o.subtotalCents)) : ''}
${o.discountCents > 0 ? tot('Remise', `&minus;${eurosHtml(o.discountCents)}`) : ''}
${tot('Livraison', 'Offerte')}
${o.totalCents !== null ? tot('Total payé', eurosHtml(o.totalCents), true) : ''}
</table>`
}

function recapText(o: Order) {
  if (!o.lines) return o.totalCents !== null ? `Montant payé : ${euros(o.totalCents)}` : ''
  const rows = o.lines.map((l) => `- ${l.quantity} × ${l.name}${l.detail ? ` (${l.detail})` : ''} : ${euros(l.totalCents)}`)
  return [
    ...rows,
    '',
    o.subtotalCents !== null ? `Sous-total : ${euros(o.subtotalCents)}` : '',
    o.discountCents > 0 ? `Remise : -${euros(o.discountCents)}` : '',
    'Livraison : offerte',
    o.totalCents !== null ? `Total payé : ${euros(o.totalCents)}` : '',
  ]
    .filter((x, i, a) => x !== '' || (i > 0 && a[i - 1] !== ''))
    .join('\n')
}

/* ── 1. Confirmation au client ── */

export function customerConfirmationEmail(o: Order): Email {
  const hello = o.customer.name ? `Bonjour ${o.customer.name},` : 'Bonjour,'
  const w = words(o.lines)
  const back = `Vous avez 14 jours après la réception pour nous retourner ${w.item}, dans son emballage d’origine et en parfait état.`
  const html = layout(
    `${label('Commande confirmée')}
${h1('Merci pour votre commande')}
${p(`${esc(hello)}<br>nous avons bien reçu votre paiement. Voici le récapitulatif.`)}
${recapHtml(o)}
${o.address.length ? `${label('Adresse de livraison')}${box(o.address.map(esc).join('<br>'))}` : ''}
${label('La suite')}
${p(w.made)}
${p(`${w.sent} Vous recevez alors un email avec le numéro de suivi.`)}
${p(back)}
${p(contactHtml, 'margin:20px 0 0;')}`,
    `Hurûf Paris · <a href="${SITE_URL}" style="color:${C.text2};">huruf-paris.fr</a><br>Référence de la commande&nbsp;: ${esc(o.ref)}`
  )
  const text = [
    'Merci pour votre commande',
    '',
    hello,
    'nous avons bien reçu votre paiement. Voici le récapitulatif.',
    '',
    recapText(o),
    '',
    ...(o.address.length ? ['Adresse de livraison :', ...o.address, ''] : []),
    w.made,
    `${w.sent} Vous recevez alors un email avec le numéro de suivi.`,
    back,
    '',
    `Une question ? Répondez à cet email ou écrivez à ${CONTACT_EMAIL}.`,
    '',
    `Hurûf Paris · huruf-paris.fr · Référence de la commande : ${o.ref}`,
  ].join('\n')
  return { subject: `Votre commande Hurûf Paris est confirmée, réf. ${o.ref}`, html, text }
}

/* ── 2. Notification interne (contact@huruf-paris.fr) : tout ce qu'il faut pour préparer la commande ── */

export function internalOrderEmail(o: Order): Email {
  const name = o.customer.name || 'Client sans nom'
  const total = o.totalCents !== null ? euros(o.totalCents) : 'montant inconnu'
  const th = `padding:8px 6px;border-bottom:2px solid ${C.ink};font-size:12px;text-align:left;color:${C.text2};font-weight:normal;`
  const td = `padding:9px 6px;border-bottom:1px solid ${C.line};vertical-align:top;`
  const itemsHtml = o.lines
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 18px;font-family:${SANS};font-size:15px;color:${C.text};">
<tr><th style="${th}">Produit</th><th style="${th}">Cadre</th><th style="${th}text-align:center;">Qté</th><th style="${th}text-align:right;">Prix</th><th style="${th}text-align:right;">Total</th></tr>
${o.lines
  .map(
    (l) => `<tr>
<td style="${td}">${esc(l.name)}${l.detail ? `<br><span style="color:${C.text2};font-size:13px;">${detailHtml(l.detail)}</span>` : ''}${l.print ? `<br><span style="color:${C.ink};font-size:13px;">À imprimer&nbsp;: ${l.print.map(esc).join('<br>')}</span>` : ''}</td>
<td style="${td}"><b>${esc(l.wood)}</b></td>
<td style="${td}text-align:center;"><b>${l.quantity}</b></td>
<td style="${td}text-align:right;white-space:nowrap;">${eurosHtml(l.unitCents)}</td>
<td style="${td}text-align:right;white-space:nowrap;">${eurosHtml(l.totalCents)}</td>
</tr>`
  )
  .join('')}
</table>${o.lines.some((l) => l.print) ? p(`<b>Papier des affiches&nbsp;:</b> ${esc(PAPER_ORDER)}.`) : ''}`
    : p('<b>Détail des articles indisponible.</b> Ouvrez le paiement dans Stripe pour le voir.')
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:${C.text2};white-space:nowrap;vertical-align:top;">${k}</td><td style="padding:6px 0;">${v}</td></tr>`
  const sums = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px;font-family:${SANS};font-size:15px;color:${C.text};">
${o.subtotalCents !== null ? row('Sous-total', eurosHtml(o.subtotalCents)) : ''}
${row('Remise', o.discountCents > 0 ? `&minus;${eurosHtml(o.discountCents)}${o.discountLabel ? ` (${esc(o.discountLabel)})` : ''}` : 'aucune')}
${row('Livraison', 'offerte')}
${row('<b>Total payé</b>', `<b>${o.totalCents !== null ? eurosHtml(o.totalCents) : 'voir Stripe'}</b>`)}
</table>`
  const mail = o.customer.email ? `<a href="mailto:${esc(o.customer.email)}" style="color:${C.ink};">${esc(o.customer.email)}</a>` : 'non renseigné'
  const client = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px;font-family:${SANS};font-size:15px;color:${C.text};">
${row('Nom', esc(name))}
${row('Email', mail)}
${row('Téléphone', o.customer.phone ? esc(o.customer.phone) : 'non renseigné')}
${row('Adresse', o.address.length ? o.address.map(esc).join('<br>') : 'non renseignée')}
</table>`
  const stripeUrl = o.paymentId ? `https://dashboard.stripe.com/payments/${encodeURIComponent(o.paymentId)}` : 'https://dashboard.stripe.com/payments'
  const html = layout(
    `${label(`Commande ${o.ref} · ${o.date}`)}
${h1(`Nouvelle commande, ${total}`)}
${label('À commander')}
${itemsHtml}
${sums}
${label('Client et livraison')}
${client}
${p(`<a href="${stripeUrl}" style="color:${C.ink};">Voir le paiement dans Stripe</a>`)}`,
    `Session Stripe&nbsp;: ${esc(o.sessionId)}`
  )
  const text = [
    `Nouvelle commande ${o.ref} (${o.date})`,
    '',
    'À commander :',
    ...(o.lines
      ? o.lines.flatMap((l) => [
          `- ${l.quantity} × ${l.name}, cadre : ${l.wood}${l.detail ? ` (${l.detail})` : ''}, ${euros(l.unitCents)} pièce, ${euros(l.totalCents)}`,
          ...(l.print ?? []).map((f) => `  à imprimer : ${f}`),
        ])
      : ['Détail indisponible : voir Stripe.']),
    ...(o.lines?.some((l) => l.print) ? [`Papier des affiches : ${PAPER_ORDER}.`] : []),
    '',
    o.subtotalCents !== null ? `Sous-total : ${euros(o.subtotalCents)}` : '',
    `Remise : ${o.discountCents > 0 ? `-${euros(o.discountCents)}${o.discountLabel ? ` (${o.discountLabel})` : ''}` : 'aucune'}`,
    'Livraison : offerte',
    `Total payé : ${total}`,
    '',
    `Nom : ${name}`,
    `Email : ${o.customer.email || 'non renseigné'}`,
    `Téléphone : ${o.customer.phone || 'non renseigné'}`,
    'Adresse :',
    ...(o.address.length ? o.address : ['non renseignée']),
    '',
    `Stripe : ${stripeUrl}`,
  ]
    .filter((x, i, a) => x !== '' || (i > 0 && a[i - 1] !== ''))
    .join('\n')
  return { subject: `Nouvelle commande ${total}, ${name}`, html, text }
}

/* ── 3. Demande d'avis, programmée après la livraison ── */

/** Une photo de client ne se montre jamais sans son accord */
const PHOTO = 'Une photo de votre mur nous ferait très plaisir\u00a0: répondez à cet email. Nous ne la montrons jamais sans votre accord.'

export function reviewRequestEmail(customerName: string | null, reviewUrl: string, lines: OrderLine[] | null = null): Email {
  const hello = customerName ? `Bonjour ${customerName},` : 'Bonjour,'
  const w = words(lines)
  const html = layout(
    `${h1(w.like)}
${p(`${esc(hello)}<br>${w.liked}, un avis sur Google nous aide beaucoup&nbsp;: c’est ainsi que d’autres personnes nous découvrent.`)}
<p style="margin:22px 0;"><a href="${esc(reviewUrl)}" style="display:inline-block;background:${C.ink};color:#ffffff;padding:13px 22px;font-family:${SANS};font-size:15px;font-weight:bold;text-decoration:none;">Laisser un avis sur Google</a></p>
${p(PHOTO)}
${p(`Un souci avec votre commande&nbsp;? Répondez à cet email ou écrivez à <a href="mailto:${CONTACT_EMAIL}" style="color:${C.ink};">${CONTACT_EMAIL}</a>.`)}`,
    `Hurûf Paris · <a href="${SITE_URL}" style="color:${C.text2};">huruf-paris.fr</a>`
  )
  const text = [
    w.like,
    '',
    hello,
    `${w.liked}, un avis sur Google nous aide beaucoup : c’est ainsi que d’autres personnes nous découvrent.`,
    '',
    `Laisser un avis sur Google : ${reviewUrl}`,
    '',
    PHOTO,
    '',
    `Un souci avec votre commande ? Répondez à cet email ou écrivez à ${CONTACT_EMAIL}.`,
  ].join('\n')
  return { subject: w.like, html, text }
}

/* ── 4. Paiement commencé mais pas terminé (session expirée) ── */

export function abandonedCartEmail(customerName: string | null, lines: OrderLine[] | null): Email {
  const hello = customerName ? `Bonjour ${customerName},` : 'Bonjour,'
  const w = words(lines)
  const list = lines?.length
    ? box(lines.map((l) => `${l.quantity} × <b>${esc(l.name)}</b>${l.detail ? `<br><span style="color:${C.text2};font-size:13px;">${detailHtml(l.detail)}</span>` : ''}`).join('<br><br>'))
    : ''
  const html = layout(
    `${label('Commande non terminée')}
${h1('Votre sélection vous attend')}
${p(`${esc(hello)}<br>vous avez commencé une commande sur Hurûf Paris sans la terminer. Rien ne vous a été facturé.`)}
${list}
<p style="margin:22px 0;"><a href="${SITE_URL}/${w.path}" style="display:inline-block;background:${C.ink};color:#ffffff;padding:13px 22px;font-family:${SANS};font-size:15px;font-weight:bold;text-decoration:none;">${w.again}</a></p>
${p(contactHtml)}`,
    `Hurûf Paris · <a href="${SITE_URL}" style="color:${C.text2};">huruf-paris.fr</a>`
  )
  const text = [
    'Votre sélection vous attend',
    '',
    hello,
    'vous avez commencé une commande sur Hurûf Paris sans la terminer. Rien ne vous a été facturé.',
    '',
    ...(lines?.length ? [...lines.map((l) => `- ${l.quantity} × ${l.name}${l.detail ? ` (${l.detail})` : ''}`), ''] : []),
    `${w.again} : ${SITE_URL}/${w.path}`,
    '',
    `Une question ? Répondez à cet email ou écrivez à ${CONTACT_EMAIL}.`,
  ].join('\n')
  return { subject: 'Votre sélection vous attend', html, text }
}
