import "../styles/Banner.scss";

function Banner({ title, image }) {
  return (
    <section
      className="banner"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="banner-overlay"></div>
      <h1>{title}</h1>
    </section>
  );
}

export default Banner;
