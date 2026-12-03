import { TECHNOLOGIES } from "../lib/content";

export default function TechMarquee() {
  const items = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <div className="g-marquee" aria-label="Technologies we use">
      <div className="g-marquee-track">
        {items.map((tech, index) => (
          <span className="g-marquee-item" key={`${tech}-${index}`}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
