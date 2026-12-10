import Banner from "../components/Banner";
import Card from "../components/Card";
import logements from "../data/data.json";
import "../styles/index.scss";
import background from "../assets/background.png";

function Home() {
  return (
    <div className="home">
      <Banner title="Chez vous, partout et ailleurs" image={background}/>

      <section className="cards-container">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            image={logement.cover}
          />
        ))}
      </section>
    </div>
  );
}

export default Home;