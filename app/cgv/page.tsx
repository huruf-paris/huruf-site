import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/data/site'
import { shipDays } from '@/lib/dates'

export const metadata = pageMeta({
  title: 'Conditions générales de vente',
  description: 'Conditions générales de vente des tableaux et des affiches de calligraphie arabe Hurûf Paris.',
  path: '/cgv',
})

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function CGVPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <p className="cap">Informations légales</p>
        <h1>Conditions générales de vente</h1>
        <p className="sub">Dernière mise à jour : décembre 2026</p>
      </div>
      <div className="prose">
        <section>
          <h2>1. Objet</h2>
          <p>
            Les présentes Conditions Générales de Vente (CGV) régissent l’ensemble des ventes conclues entre Hurûf
            (ci-après «&nbsp;le Vendeur&nbsp;») et tout client (ci-après «&nbsp;l’Acheteur&nbsp;») passant commande sur le site
            www.huruf-paris.fr.
          </p>
        </section>
        <section>
          <h2>2. Produits</h2>
          <p>
            Les tableaux et les affiches de calligraphie arabe proposés à la vente sont des compositions conçues
            numériquement, imprimées en haute définition chez un imprimeur professionnel. De légères variations de
            couleur par rapport aux photos peuvent exister, selon l’écran utilisé et l’impression.
          </p>
          <p>
            Les tableaux sont livrés dans leur cadre en bois, teinte noyer ou naturelle, au choix de l’Acheteur. Le
            format disponible est : 30 × 40 cm.
          </p>
          <p>
            Les affiches sont livrées sans cadre. Les cadres visibles sur leurs photos donnent une idée du rendu et ne
            sont pas fournis. Les formats disponibles sont : 21 × 30, 30 × 42, 40 × 50, 50 × 70 et 61 × 91 cm.
          </p>
        </section>
        <section>
          <h2>3. Prix</h2>
          <p>
            Les prix sont indiqués en euros (€) toutes taxes comprises (TTC). Le Vendeur se réserve le droit de
            modifier ses prix à tout moment, mais les produits sont facturés sur la base du tarif en vigueur au moment
            de la validation de la commande.
          </p>
          <p>
            Dès deux articles dans le panier, une remise de 10 % est déduite automatiquement du total ; un lot compte
            pour un article. Pendant une offre limitée dans le temps sur les tableaux encadrés, les taux annoncés en haut
            du site, dès le premier tableau, remplacent ces 10 % pour les tableaux, jusqu’à la date indiquée, incluse
            (heure de Paris). Les affiches sans cadre gardent la remise de 10 % dès deux articles.
          </p>
          <p>
            Le prix barré est le prix habituel du produit, le plus bas pratiqué sur le site pendant les 30 jours qui
            précèdent l’offre. Le code de bienvenue ne s’ajoute pas à une remise automatique.
          </p>
        </section>
        <section>
          <h2>4. Commande et paiement</h2>
          <p>
            La commande est définitivement validée après confirmation du paiement. Le paiement est sécurisé via Stripe
            (chiffrement SSL). Nous acceptons les cartes Visa, Mastercard, American Express et toutes les cartes
            bancaires standard.
          </p>
          <p>Un email de confirmation est envoyé à l’Acheteur dès validation du paiement.</p>
        </section>
        <section>
          <h2>5. Livraison</h2>
          <div className="dl">
            <p>
              <span>Zones de livraison</span>France métropolitaine, autres pays de l’Union européenne, Suisse et Monaco
            </p>
            <p>
              <span>Délai d’expédition</span>Après confirmation du paiement : {shipDays(false)} pour les tableaux, {shipDays(true)} pour les
              affiches, imprimées à la commande. Une commande qui réunit les deux part avec le délai des affiches.
            </p>
            <p>
              <span>Délai de livraison</span>3 à 5 jours ouvrés après expédition en France, jusqu’à 8 jours ailleurs en Europe
            </p>
            <p>
              <span>Frais de livraison</span>Offerts sur toutes les commandes
            </p>
          </div>
          <p style={{ marginTop: 12 }}>
            En cas d’absence lors de la livraison, un avis de passage sera déposé et le colis sera disponible en point
            relais selon les modalités du transporteur.
          </p>
        </section>
        <section>
          <h2>6. Droit de rétractation</h2>
          <p>
            Conformément à l’article L221-18 du Code de la consommation, l’Acheteur dispose d’un délai de{' '}
            <strong>14 jours</strong> à compter de la réception du produit pour exercer son droit de rétractation, sans
            avoir à justifier de motif.
          </p>
          <p>
            Pour exercer ce droit, l’Acheteur doit notifier sa décision par email à <Mail /> avant l’expiration du
            délai.
          </p>
          <p>
            Le produit doit être retourné dans son emballage d’origine, en parfait état, non utilisé. Les frais de
            retour sont à la charge de l’Acheteur. Le remboursement sera effectué dans un délai de 5 jours ouvrés après
            réception du retour.
          </p>
          <p>
            Exception : les commandes sur mesure (personnalisées) ne peuvent pas faire l’objet d’un droit de
            rétractation, conformément à l’article L221-28 du Code de la consommation.
          </p>
        </section>
        <section>
          <h2>7. Garantie légale</h2>
          <p>
            Tous nos produits bénéficient des garanties légales françaises&nbsp;: garantie légale de conformité (article
            L217-4 du Code de la consommation) et garantie contre les vices cachés (articles 1641 à 1648 du Code
            civil).
          </p>
          <p>
            En cas de produit défectueux ou endommagé lors du transport, l’Acheteur doit nous contacter dans les 48
            heures suivant la réception, avec des photos à l’appui. Nous enverrons un produit de remplacement sans
            frais.
          </p>
        </section>
        <section>
          <h2>8. Responsabilité</h2>
          <p>
            Le Vendeur ne pourra être tenu responsable des dommages résultant d’une mauvaise utilisation du produit,
            d’un cas de force majeure, ou de faits imputables à un tiers.
          </p>
        </section>
        <section>
          <h2>9. Litiges</h2>
          <p>
            En cas de litige, l’Acheteur est invité à contacter en premier lieu le service client à <Mail /> pour
            trouver une solution amiable.
          </p>
          <p>
            À défaut de résolution amiable, le litige sera soumis aux tribunaux français compétents. Les présentes CGV
            sont soumises au droit français.
          </p>
        </section>
        <p className="page-links">
          <Link className="lnk" href="/mentions-legales">
            Mentions légales
          </Link>
          <Link className="lnk" href="/faq">
            Questions
          </Link>
        </p>
      </div>
    </div>
  )
}
