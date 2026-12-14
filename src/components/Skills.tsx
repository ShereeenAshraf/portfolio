import { useState } from "react";
import { languages } from "../content.ts";

type Group = "Frontend" | "AI & Tools" | "Backend";

const nodes: { id: string; label: string; group: Group; x: number; y: number }[] = [
  { id: "html", label: "HTML", group: "Frontend", x: 38, y: 22 },
  { id: "css", label: "CSS", group: "Frontend", x: 54, y: 16 },
  { id: "js", label: "JavaScript", group: "Frontend", x: 72, y: 20 },
  { id: "ts", label: "TypeScript", group: "Frontend", x: 86, y: 34 },
  { id: "react", label: "React", group: "Frontend", x: 48, y: 38 },
  { id: "rn", label: "React Native", group: "Frontend", x: 66, y: 46 },
  { id: "redux", label: "Redux", group: "Frontend", x: 36, y: 52 },
  { id: "context", label: "Context API", group: "Frontend", x: 82, y: 54 },
  { id: "zustand", label: "Zustand", group: "Frontend", x: 58, y: 64 },
  { id: "rest", label: "REST APIs", group: "Frontend", x: 74, y: 74 },
  { id: "cursor", label: "Cursor", group: "AI & Tools", x: 28, y: 70 },
  { id: "figma", label: "Figma", group: "AI & Tools", x: 46, y: 82 },
  { id: "git", label: "Git", group: "AI & Tools", x: 88, y: 78 },
  { id: "android", label: "Android Studio", group: "AI & Tools", x: 22, y: 42 },
  { id: "agents", label: "AI agents", group: "AI & Tools", x: 62, y: 90 },
  { id: "python", label: "Python", group: "Backend", x: 40, y: 58 },
  { id: "django", label: "Django", group: "Backend", x: 78, y: 62 },
  { id: "sql", label: "SQL", group: "Backend", x: 30, y: 86 },
  { id: "mongo", label: "MongoDB", group: "Backend", x: 92, y: 48 },
];

const links: [string, string][] = [
  ["html", "css"],
  ["css", "js"],
  ["js", "ts"],
  ["js", "react"],
  ["ts", "react"],
  ["react", "rn"],
  ["react", "redux"],
  ["react", "context"],
  ["rn", "zustand"],
  ["zustand", "rest"],
  ["redux", "python"],
  ["python", "django"],
  ["django", "sql"],
  ["ts", "mongo"],
  ["cursor", "figma"],
  ["figma", "agents"],
  ["git", "django"],
  ["android", "rn"],
  ["cursor", "react"],
];

const groups: Group[] = ["Frontend", "AI & Tools", "Backend"];

export function Skills() {
  const [filter, setFilter] = useState<Group | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const active = new Set(
    nodes.filter((node) => filter === null || node.group === filter).map((node) => node.id),
  );
  if (hover) {
    active.add(hover);
    for (const [a, b] of links) {
      if (a === hover) active.add(b);
      if (b === hover) active.add(a);
    }
  }
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

  return (
    <section id="skills" className="skill-map" aria-labelledby="skills-heading">
      <div className="wrap skill-layout">
        <div className="skill-copy">
          <p className="kicker">Skills</p>
          <h2 id="skills-heading">What I work with</h2>
          <p className="skill-languages">
            {languages.map((language) => `${language.name}, ${language.level}`).join(" · ")}
          </p>
          <div className="skill-chips" role="tablist" aria-label="Filter skills">
            {groups.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={filter === group}
                className={filter === group ? "is-on" : ""}
                onClick={() => setFilter(group)}
              >
                {group}
              </button>
            ))}
          </div>
        </div>
        <div className="skill-field">
          <svg className="skill-lines" viewBox="0 0 100 100" aria-hidden="true">
            {links.map(([a, b]) => {
              const from = byId[a];
              const to = byId[b];
              if (!from || !to) return null;
              const lit = active.has(a) && active.has(b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={lit ? "is-lit" : ""}
                />
              );
            })}
          </svg>
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className={active.has(node.id) ? "skill-node is-on" : "skill-node"}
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
    </section>
  );
}
