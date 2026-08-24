import { Arrow } from "./Arrow";
export function About() {
  return (
    <section className="about section container" id="about">
      <div className="section-label">01 / ABOUT</div>
      <div className="about-content">
        <h2>
          I turn product ideas into <em>scalable web experiences.</em>
        </h2>
        <div className="about-copy">
          <p>
            I am a Software Engineer and Website developer based in India. I enjoy
            solving real problems with clean code, intuitive interfaces, and
            dependable systems.
          </p>
          <a className="text-link" href="#contact">
            Work with me <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}
