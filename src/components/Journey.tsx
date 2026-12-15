import portrait from "../assets/photo-alt.jpg";
import { Wipe } from "./Motion.tsx";

const steps: readonly { when: string; title: string; text: string; now?: boolean }[] = [
  {
    when: "2024 — Present",
    title: "Software Engineer · Expertex",
    text: "Front-end for an AI web platform, plus React Native mobile work.",
    now: true,
  },
  {
    when: "Now",
    title: "Instructor · TechSeeds",
    text: "Teaching programming, AI and game development.",
  },
  {
    when: "2022 — 2023",
    title: "Team Leader · Designing & Media Team",
    text: "Best Leader in the Community.",
  },
  {
    when: "2021 — 2023",
    title: "IEEE Web Team",
    text: "Best Member.",
  },
  {
    when: "2020 — 2024",
    title: "BSc Computer Science & AI",
    text: "Fayoum University.",
  },
];

export function Journey() {
  return (
    <section className="sec" id="journey">
      <div className="wrap">
        <div className="learn">
          <div>
            <div className="kick">04 — Always learning</div>
            <div className="quote reveal-block">
              I learn fast, and I love <em>sharing</em> what I learn.
            </div>
            <p className="sub learn-sub">
              From a computer science and AI degree to team leadership, web development and teaching — I keep adding
              skills and passing them on.
            </p>
          </div>
          <div className="tl">
            {steps.map((step) => (
              <div className={step.now ? "ti now" : "ti"} key={step.title}>
                <small>{step.when}</small>
                <b>{step.title}</b>
                <span>{step.text}</span>
              </div>
            ))}
            <div className="courses">
              Courses: Front End React (ITI) · Web Development with Django (ITI) · Version Control (Meta) · Web Design
              for Everybody (University of Michigan)
            </div>
          </div>
        </div>
        <article className="card teach reveal">
          <img src={portrait} alt="Shereen Ashraf" />
          <div>
            <div className="kick">05 — Teaching</div>
            <Wipe as="h3" text="I love teaching." />
            <p>
              At TechSeeds I teach programming, AI and game development to teenagers. Explaining an idea clearly is the
              best way to understand it deeply — so teaching and learning go hand in hand for me.
            </p>
            <div className="tags">
              <span className="tag2">Programming</span>
              <span className="tag2">AI</span>
              <span className="tag2">Game development</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
