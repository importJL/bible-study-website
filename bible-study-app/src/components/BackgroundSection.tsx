interface BackgroundSectionProps {
  sadducees: string[];
  pharisees: string[];
}

function BackgroundSection({ sadducees, pharisees }: BackgroundSectionProps) {
  return (
    <section id="background" className="passage-section">
      <h2>Background Information</h2>
      <div className="background-grid">
        <div className="background-card sadducees">
          <h3>Sadducees</h3>
          <ul>
            {sadducees.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="background-card pharisees">
          <h3>Pharisees</h3>
          <ul>
            {pharisees.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default BackgroundSection;