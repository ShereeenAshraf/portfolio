import { Wipe } from "./Motion.tsx";

const groups: readonly {
  title: string;
  tags: readonly string[];
  text?: string;
}[] = [
  {
    title: "Front-end & mobile",
    tags: [
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Redux",
      "Context API",
      "Zustand",
      "REST APIs",
    ],
  },
  {
    title: "AI tools",
    tags: ["AI agents", "Cursor"],
    text: "I work with AI tools and AI coding agents to build and ship faster.",
  },
  {
    title: "E-commerce",
    tags: ["Shopify stores"],
    text: "Turning Shopify stores into mobile apps (React Native).",
  },
  {
    title: "Back-end & data",
    tags: ["Python", "Django", "SQL", "MongoDB"],
  },
  {
    title: "Design",
    tags: ["Figma"],
  },
  {
    title: "Tools & workflow",
    tags: ["Git", "GitHub", "Android Studio"],
  },
];

export function Skills() {
  return (
    <section className="sec skills" id="skills">
      <div className="wrap">
        <div className="head skills-head">
          <div>
            <div className="kick">03 — Skills &amp; expertise</div>
            <Wipe text="What I work with" />
            <p className="sub">
              Front-end and mobile development, backed by AI tools that help me learn and build faster.
            </p>
          </div>
        </div>
        <div className="skgrid">
          {groups.map((group) => (
            <article className="sk reveal" key={group.title}>
              <div className="skh">{group.title}</div>
              <div className="tags">
                {group.tags.map((tag) => (
                  <span className="tag2" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              {group.text ? <p className="skp">{group.text}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
