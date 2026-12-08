import "../styles/Banner.scss";
import background from "../assets/background.png";

function Banner({ title }) {
  console.log(background);
  return (
    <section
      className="banner"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="banner-overlay"></div>
      <h1>{title}</h1>
    </section>
  );
}

export default Banner;