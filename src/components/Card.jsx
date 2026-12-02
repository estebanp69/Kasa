import "../styles/Card.scss";

function Card({ title, image, description }) {
  return (
    <article className="card">
      <img src={image} alt={title} />

      <div className="card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default Card;