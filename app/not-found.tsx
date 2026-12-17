import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap center-page">
      <div className="box">
        <p className="cap">Erreur 404</p>
        <h1>Page introuvable</h1>
        <p className="sub">Cette page n’existe pas ou a été déplacée.</p>
        <div className="btns">
          <Link className="btn" href="/boutique">
            Voir les tableaux
          </Link>
          <Link className="btn ghost" href="/">
            Accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
