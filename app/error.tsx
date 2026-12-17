'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="wrap center-page">
      <div className="box">
        <h1>Un problème est survenu</h1>
        <p className="sub">La page n’a pas pu s’afficher. Réessayez, ou revenez à l’accueil.</p>
        <div className="btns">
          <button className="btn" type="button" onClick={reset}>
            Réessayer
          </button>
          <Link className="btn ghost" href="/">
            Accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
