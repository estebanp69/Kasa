import { Link } from "react-router-dom";
import "../styles/Card.scss";

function Card({ id, title, image }) {
  return (
    <Link to={`/logement/${id}`} className="card-link">
      <article className="card">
        <img src={image} alt={title} />

        <div className="card-overlay">
          <h2>{title}</h2>
        </div>
      </article>
    </Link>
  );
}

export default Card;
