import { useState } from "react";
import { Constellation } from "./Constellation.tsx";

type Group = "Frontend" | "AI & Tools" | "Backend";

type Skill = {
  id: string;
  label: string;
  group: Group;
  x: number;
  y: number;
};

const nodes: Skill[] = [
  { id: "react", label: "React", group: "Frontend", x: 38, y: 20 },
  { id: "ts", label: "TypeScript", group: "Frontend", x: 58, y: 12 },
  { id: "js", label: "JavaScript", group: "Frontend", x: 80, y: 26 },
  { id: "css", label: "CSS", group: "Frontend", x: 20, y: 36 },
  { id: "rn", label: "React Native", group: "Frontend", x: 52, y: 40 },
  { id: "redux", label: "Redux", group: "Frontend", x: 34, y: 56 },
  { id: "cursor", label: "Cursor", group: "AI & Tools", x: 12, y: 64 },
  { id: "django", label: "Django", group: "Backend", x: 74, y: 48 },
  { id: "python", label: "Python", group: "Backend", x: 56, y: 66 },
  { id: "git", label: "Git", group: "AI & Tools", x: 88, y: 66 },
  { id: "figma", label: "Figma", group: "AI & Tools", x: 30, y: 80 },
  { id: "sql", label: "SQL", group: "Backend", x: 50, y: 88 },
  { id: "agents", label: "AI agents", group: "AI & Tools", x: 72, y: 84 },
];

const links: [string, string][] = [
  ["react", "ts"],
  ["ts", "js"],
  ["js", "django"],
  ["django", "rn"],
  ["rn", "react"],
  ["react", "css"],
  ["css", "redux"],
  ["redux", "cursor"],
  ["redux", "figma"],
  ["figma", "sql"],
  ["sql", "python"],
  ["python", "django"],
  ["django", "git"],
  ["git", "agents"],
  ["agents", "sql"],
  ["python", "rn"],
  ["css", "cursor"],
];

const groups: Group[] = ["Frontend", "AI & Tools", "Backend"];

export function Skills() {
  const [filter, setFilter] = useState<Group | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const dimmed = (node: Skill) => filter !== null && node.group !== filter;

  return (
    <section id="skills" className="skill-map" aria-labelledby="skills-heading">
      <Constellation variant="right" />
      <div className="wrap skill-layout">
        <div className="skill-copy">
          <p className="kicker">Skills</p>
          <h2 id="skills-heading">What I work with</h2>
          <div className="skill-chips" role="tablist" aria-label="Filter skills">
            {groups.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={filter === group}
                className={filter === group ? "is-on" : ""}
                onClick={() => setFilter((current) => (current === group ? null : group))}
              >
                {group}
              </button>
            ))}
          </div>
        </div>
        <div className="skill-field">
          <svg className="skill-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {links.map(([a, b]) => {
              const from = byId[a];
              const to = byId[b];
              if (!from || !to) return null;
              const quiet = dimmed(from) || dimmed(to);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={quiet ? "is-dim" : ""}
                />
              );
            })}
          </svg>
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className={[
                "skill-node",
                dimmed(node) ? "is-dim" : "is-on",
                hover === node.id ? "is-hot" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onMouseEnter={() => setHover(node.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(node.id)}
              onBlur={() => setHover(null)}
            >
              {node.label}
            </button>
          ))}
        </div>
      </div>
      <div className="skill-status">
        <p>
          <span className="status-dot" aria-hidden="true" />
          Available for freelance
        </p>
        <p className="hero-status-meta">
          <span>Based in Fayoum, Egypt</span>
          <span>© 2026</span>
        </p>
      </div>
    </section>
  );
}
