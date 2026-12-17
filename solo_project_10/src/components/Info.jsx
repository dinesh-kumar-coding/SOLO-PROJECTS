import photo from "../images/frog.png";

export default function Info() {
  return (
    <section className="info">
      {/* Vite turns the import above into the final URL, so the
          image still works after a build.
          Writing src="../images/photo.jpg" directly would break. */}
      <img className="info--photo" src={photo} alt="Dinesh Kumar Puchala" />

      <h1 className="info--name">Dinesh Kumar Puchala</h1>
      <p className="info--role">I’m currently a full-time 'figuring it out' intern.</p>

      <div className="info--buttons">
        <a className="btn btn--email" href="mailto:dineshpucchal@gmail.com">
          <i className="fa-solid fa-envelope"></i>
          Email
        </a>
        <a href="https://www.linkedin.com/in/dineshpuchala/" target="_blank" rel="noreferrer" className="btn btn--linkedin">
          <i className="fa-brands fa-linkedin"></i>
          Linkedin
        </a>
      </div>
    </section>
  );
}
