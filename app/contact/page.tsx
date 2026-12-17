import Icon from '@/components/Icon'
import ContactForm from './ContactForm'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL, SOCIALS } from '@/data/site'

export const metadata = pageMeta({
  title: 'Nous écrire',
  description:
    'Une question sur un tableau, une commande ou une livraison ? Écrivez à Hurûf Paris : contact@huruf-paris.fr. Réponse sous 48 heures.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Nous écrire</h1>
        <p className="sub">Une question ? Nous vous répondons sous 48 heures.</p>
      </div>
      <div className="contact">
        <aside className="contact-info">
          <div>
            <span className="cap">Email</span>
            <a className="lnk" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <span className="cap">Adresse</span>
            <p>
              60 Rue François Ier
              <br />
              75008 Paris, France
            </p>
          </div>
          <div>
            <span className="cap">Nous suivre</span>
            <div className="socials" style={{ marginTop: 6 }}>
              <a href={SOCIALS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <Icon name="ig" />
              </a>
              <a href={SOCIALS.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                <Icon name="tiktok" />
              </a>
              <a href={SOCIALS.pinterest} aria-label="Pinterest" target="_blank" rel="noopener noreferrer">
                <Icon name="pinterest" />
              </a>
            </div>
          </div>
        </aside>
        <ContactForm />
      </div>
    </div>
  )
}
