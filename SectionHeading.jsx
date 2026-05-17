export default function SectionHeading({ title, subtitle, badge }) {
  return (
    <div className="section-heading">
      {badge && <div className="section-badge">{badge}</div>}
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}
