import { useEffect, useRef } from "react";
import avatar1 from "../assets/avatar-anisha.png";
import avatar2 from "../assets/avatar-ali.png";
import avatar3 from "../assets/avatar-richard.png";
import avatar4 from "../assets/avatar-shanai.png";
import GetStartedBtn from "./GetStartedBtn";

function ThirdSection() {
  const containerRef = useRef(null);

  const testimonials = [
    {
      image: avatar1,
      name: "Anisha Li",
      contents:
        "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”",
    },
    {
      image: avatar2,
      name: "Ali Bravo",
      contents:
        "“We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.”",
    },
    {
      image: avatar3,
      name: "Richard Watts",
      contents:
        "“Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!”",
    },
    {
      image: avatar4,
      name: "Shanai Gough",
      contents:
        "“Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.”",
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const firstCard = container.querySelector(".testimonial-card");

      if (firstCard) {
        const cardWidth = firstCard.offsetWidth;
        const gap = 32;
        const containerWidth = container.offsetWidth;

        const scrollPosition = cardWidth + gap - (containerWidth / 2 - cardWidth / 2)

        container.scrollLeft = scrollPosition
      }
    }
  }, []);

  return (
    <section className="third-section">
      <div className="section-content">
        <h2>What they've said</h2>
        <div className="testimonials-container" ref={containerRef}>
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <img src={testimonial.image} alt={testimonial.image} />
              <h3>{testimonial.name}</h3>
              <p>{testimonial.contents}</p>
            </div>
          ))}
        </div>
        <GetStartedBtn />
      </div>
    </section>
  );
}

export default ThirdSection;
