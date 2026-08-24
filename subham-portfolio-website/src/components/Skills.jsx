const skills = [
  ["Frontend", "React.js, JavaScript, TypeScript, HTML, CSS"],
  ["Backend", "Node.js, Express.js, MongoDB"],
  ["Tools", "Git, GitHub, Postman, Vite, Firebase, Figma"],
];
export function Skills() {
  return (
    <section className="skills section container" id="skills">
      <div className="section-label">04 / SKILLS</div>
      <div className="skills-content">
        <h2>
          A practical toolkit,
          <br />
          <em>always growing.</em>
        </h2>
        <div className="skill-list">
          {skills.map(([label, items], index) => (
            <div className="skill-row" key={label}>
              <span>0{index + 1}</span>
              <div>
                <h3>{label}</h3>
                <p>{items}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
