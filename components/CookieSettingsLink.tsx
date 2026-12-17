'use client'

import { openConsent } from '@/lib/consent'

/** Rouvre le bandeau cookies pour changer d'avis. */
export default function CookieSettingsLink({ children = 'Cookies', className = 'linkbtn' }: { children?: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsent}>
      {children}
    </button>
  )
}
