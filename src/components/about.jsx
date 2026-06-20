import Card from "./card";
import "../index.css";

function About() {
  return (
    <section id="about" className="container about">
      <Card title="Full-stack curriculum">
        We cover MongoDB, Express, React and Node with real projects and
        deployments.
      </Card>
      <Card title="Mentorship">
        Weekly live sessions, code reviews and practical guidance to ship
        projects.
      </Card>
      <Card title="Portfolio Projects">
        Build portfolio-ready applications you can show to employers.
      </Card>
    </section>
  );
}
export default About;
