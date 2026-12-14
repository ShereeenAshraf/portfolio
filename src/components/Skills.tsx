import { useState } from "react";
import { languages } from "../content.ts";
import { Constellation } from "./Constellation.tsx";

type Group = "Frontend" | "AI & Tools" | "Backend";

type Skill = {
  id: string;
  label: string;
  group: Group;
  home: { x: number; y: number } | null;
  spot: { x: number; y: number };
};

const nodes: Skill[] = [
  { id: "html", label: "HTML", group: "Frontend", home: null, spot: { x: 18, y: 22 } },
  { id: "css", label: "CSS", group: "Frontend", home: { x: 22, y: 26 }, spot: { x: 40, y: 16 } },
  { id: "js", label: "JavaScript", group: "Frontend", home: { x: 78, y: 22 }, spot: { x: 64, y: 22 } },
  { id: "ts", label: "TypeScript", group: "Frontend", home: { x: 50, y: 12 }, spot: { x: 86, y: 30 } },
  { id: "react", label: "React", group: "Frontend", home: { x: 46, y: 48 }, spot: { x: 34, y: 46 } },
  { id: "rn", label: "React Native", group: "Frontend", home: { x: 74, y: 52 }, spot: { x: 60, y: 50 } },
  { id: "redux", label: "Redux", group: "Frontend", home: null, spot: { x: 16, y: 68 } },
  { id: "context", label: "Context API", group: "Frontend", home: null, spot: { x: 46, y: 74 } },
  { id: "zustand", label: "Zustand", group: "Frontend", home: null, spot: { x: 72, y: 76 } },
  { id: "rest", label: "REST APIs", group: "Frontend", home: null, spot: { x: 88, y: 56 } },
  { id: "cursor", label: "Cursor", group: "AI & Tools", home: { x: 18, y: 58 }, spot: { x: 22, y: 28 } },
  { id: "figma", label: "Figma", group: "AI & Tools", home: { x: 48, y: 82 }, spot: { x: 48, y: 62 } },
  { id: "git", label: "Git", group: "AI & Tools", home: { x: 88, y: 40 }, spot: { x: 78, y: 30 } },
  { id: "android", label: "Android Studio", group: "AI & Tools", home: null, spot: { x: 24, y: 72 } },
  { id: "agents", label: "AI agents", group: "AI & Tools", home: null, spot: { x: 70, y: 74 } },
  { id: "python", label: "Python", group: "Backend", home: { x: 26, y: 82 }, spot: { x: 28, y: 36 } },
  { id: "django", label: "Django", group: "Backend", home: { x: 76, y: 80 }, spot: { x: 62, y: 58 } },
  { id: "sql", label: "SQL", group: "Backend", home: null, spot: { x: 36, y: 74 } },
  { id: "mongo", label: "MongoDB", group: "Backend", home: null, spot: { x: 78, y: 32 } },
];

const links: [string, string][] = [
  ["css", "ts"],
  ["ts", "js"],
  ["js", "react"],
  ["ts", "react"],
  ["react", "rn"],
  ["react", "cursor"],
  ["react", "python"],
  ["python", "figma"],
  ["figma", "django"],
  ["rn", "git"],
  ["django", "git"],
  ["html", "css"],
  ["css", "react"],
  ["redux", "react"],
  ["context", "react"],
  ["zustand", "rn"],
  ["rest", "zustand"],
  ["cursor", "figma"],
  ["figma", "agents"],
  ["android", "cursor"],
  ["git", "agents"],
  ["python", "django"],
  ["python", "sql"],
  ["django", "mongo"],
  ["sql", "django"],
];

const groups: Group[] = ["Frontend", "AI & Tools", "Backend"];

export function Skills() {
  const [filter, setFilter] = useState<Group | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const visible = nodes.filter((node) => (filter ? node.group === filter : node.home));
  const placed = visible.map((node) => ({
    ...node,
    point: filter ? node.spot : node.home,
  }));
  const byId = Object.fromEntries(placed.map((node) => [node.id, node]));
  const hot = hover ?? (filter ? placed[0]?.id : "react");

  return (
    <section id="skills" className="skill-map" aria-labelledby="skills-heading">
      <Constellation variant="right" />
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
              const from = byId[a]?.point;
              const to = byId[b]?.point;
              if (!from || !to) return null;
              const lit = a === hot || b === hot;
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
          {placed.map((node) =>
            node.point ? (
              <button
                key={node.id}
                type="button"
                className={node.id === hot ? "skill-node is-on is-hot" : "skill-node is-on"}
                style={{ left: `${node.point.x}%`, top: `${node.point.y}%` }}
                onMouseEnter={() => setHover(node.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(node.id)}
                onBlur={() => setHover(null)}
              >
                {node.label}
              </button>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
