function SecondSection() {
  const features = [
    {
      number: "01",
      title: "Track company-wide progress",
      text: "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.",
    },
    {
      number: "02",
      title: "Advanced built-in reports",
      text: "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.",
    },
    {
      number: "03",
      title: "Everything you need in one place",
      text: "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.",
    },
  ];
  return (
    <section className="second-section">
      <div className="section-content">
        <div className="left">
          <h2>What's different about Manage?</h2>
          <p>
            Manage provides all the functionality your team needs, without the
            complexity. Our software is tailor-made for modern digital product
            teams.
          </p>
        </div>
        <div className="right">
          <div className="features-container">
            {features.map((feature, index) => (
              <div className="feature-el" key={index}>
                <div className="label">
                  <div className="number">{feature.number}</div>
                  <h3>{feature.title}</h3>
                </div>
                <article>
                  <p>{feature.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SecondSection;
