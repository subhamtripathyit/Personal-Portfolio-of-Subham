import { Arrow } from "./Arrow";
export function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="eyebrow">
        <span></span> Available for new opportunities
      </div>
      <p className="hero-kicker">Hello, I am Subham - a</p>
      <h1>
        Software Engineer
        <br />
        who builds <em>for people.</em>
      </h1>
      <div className="hero-bottom">
        <p>
          Software Engineer and Website Developer creating fast, reliable
          <br />
          web products from idea to launch.
        </p>
        <a
          className="circle-link"
          href="#projects"
          aria-label="Explore my work"
        >
          <Arrow />
        </a>
      </div>
      <div className="hero-orbit orbit-one"></div>
      <div className="hero-orbit orbit-two"></div>
    </section>
  );
}
