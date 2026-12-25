/** Un lien vers un autre site : il s'ouvre à côté, la page reste ouverte. */
export default function Away({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}
