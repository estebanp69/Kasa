import { useParams, Navigate } from "react-router-dom";
import logements from "../data/data.json";
import Slideshow from "../components/Slideshow";
import Apropos from "../components/Collapse";
import "../styles/Details.scss";

function Details() {
  const { id } = useParams();

  const logement = logements.find((item) => item.id === id);

  if (!logement) {
    return <Navigate to="/error" replace />;
  }

  // Récupération et conversion de la note JSON
  const rating = Number(logement.rating);

  return (
    <div className="details">

      {/* Carrousel */}
      <Slideshow pictures={logement.pictures} />

      {/* Informations du logement */}
      <section className="details__infos">

        <div className="details__main">
          <h1>{logement.title}</h1>
          <p className="details__location">
            {logement.location}
          </p>

          {/* Tags */}
          <div className="details__tags">
            {logement.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Hôte */}
        <div className="details__host">
          <p>{logement.host.name}</p>
          <img
            src={logement.host.picture}
            alt={logement.host.name}
          />
        </div>

        {/* Notation avec étoiles SVG */}
        <div
          className="details__rating"
          role="img"
          aria-label={`Note de ${rating} sur 5`}
        >
          {Array.from({ length: 5 }, (_, index) => {
            const active = index < rating;
            const couleur = active ? "#ff6060" : "#e3e3e3";

            return (
              <svg
                key={index}
                className="star"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4Z"
                  style={{
                    fill: couleur,
                    stroke: couleur
                  }}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            );
          })}
        </div>

      </section>

      {/* Description et équipements */}
      <section className="details__collapses">

        <Apropos title="Description">
          <p>{logement.description}</p>
        </Apropos>

        <Apropos title="Équipements">
          <ul>
            {logement.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Apropos>

      </section>

    </div>
  );
}

export default Details;
