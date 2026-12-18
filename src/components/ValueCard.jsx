// Componente ValueCard — cartão de "valor" da empresa (usado na página História).
// Componente de apresentação puro: recebe dados via props e apenas renderiza.
export default function ValueCard({ icon, title, description }) {
  return (
    <article className="value-card">
      {/* icon é uma string com a classe CSS do Font Awesome (ex: "fa-solid fa-microchip"). */}
      <i className={icon}></i>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
