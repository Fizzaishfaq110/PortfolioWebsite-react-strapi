export default function Seo({ title }) {
  return (
    <>
      <title>{title ? `${title} · Portfolio` : 'Portfolio'}</title>
      <meta name="description" content="Personal portfolio" />
    </>
  )
}
