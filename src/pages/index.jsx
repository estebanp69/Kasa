import Banner from "../components/Banner";
import Card from "../components/Card";
import logements from "../data/data.json";
import "../styles/index.scss";

function Home() {
  return (
    <div className="home">
      <Banner title="Chez vous, partout et ailleurs" />

      <section className="cards-container">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            title={logement.title}
            image={logement.cover}
          />
        ))}
      </section>
    </div>
  );
}

export default Home;