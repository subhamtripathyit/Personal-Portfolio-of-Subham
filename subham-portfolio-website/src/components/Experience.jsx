import { Arrow } from "./Arrow";
const roles = [
  {
    year: "July 2026 - Present",
    title: "Software Engineer Trainee",
    company: "Ekayaa Consulting",
    text: "Working on Distributed Computing, Platform Reliability, High Availability, Disaster Recovery, Infrastructure Automation, and Fault-Tolerant Systems.",
  },
  {
    year: "Nov 2025 - April 2026",
    title: "Web Developer Freelancer",
    company: "Self",
    text: "Built responsive and high-performance web applications using React, JavaScript, and modern frontend technologies.",
  },
  {
    year: "Aug 2025 - Oct 2025",
    title: "Data Analyst Freelancer",
    company: "Self",
    text: "Analyzed and interpreted data to identify trends, generate insights, and support data-driven decision making.",
  },
];
export function Experience() {
  return (
    <section className="experience section container" id="experience">
      <div className="section-label">02 / EXPERIENCE</div>
      <div className="experience-list">
        {roles.map((role) => (
          <article key={role.year}>
            <span className="year">{role.year}</span>
            <div>
              <h3>
                {role.title}{" "}
                {role.company && (
                  <>
                    <span>-</span> {role.company}
                  </>
                )}
              </h3>
              <p>{role.text}</p>
            </div>
            <Arrow diagonal />
          </article>
        ))}
      </div>
    </section>
  );
}
