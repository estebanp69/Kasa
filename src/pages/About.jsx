import Apropos from "../components/Collapse";
import "../styles/About.scss";
import section1 from "../assets/section1.jpg";

function About() {
  return (
    <div className="about">
    
      <img className="section1" src={section1} alt="Paysage de vallée de montagne"/>

      <div className="about__collapses">

        <Apropos title="Fiabilité">
          <p>Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.</p>
        </Apropos>

        <Apropos title="Respect">
          <p>Le respect est une valeur essentielle de Kasa.</p>
        </Apropos>

        <Apropos title="Service">
          <p>Kasa propose un service de qualité.</p>
        </Apropos>

        <Apropos title="Sécurité">
          <p>La sécurité de nos utilisateurs est une priorité.</p>
        </Apropos>

      </div>

    </div>
  );
}

export default About;
