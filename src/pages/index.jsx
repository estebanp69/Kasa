import Banner from "../components/Banner";
import Card from "../components/Card";
import "../styles/index.scss";

function Index() {
    /// Ecrire les fonctions qui vont chercher les données.
  return (
    <>
      <Banner
        title="Bienvenue sur notre site"
        image="/images/banner.jpg"
      />
    </>
  );
}

export default Index;