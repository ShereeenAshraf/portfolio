import { useState } from "react";
import { profile } from "../content.ts";
import expertex from "../assets/projects/expertex.jpg";
import glowing from "../assets/projects/glowing.png";
import boutique from "../assets/projects/boutique.png";
import feane from "../assets/projects/feane.png";
import rocket from "../assets/projects/rocket.jpg";
import restaurant from "../assets/projects/restaurant.jpg";
import prayer from "../assets/projects/prayer.jpg";
import api from "../assets/projects/api.jpg";
import cafe from "../assets/projects/cafe.jpg";
import { Wipe } from "./Motion.tsx";
import { ChatStage, StoreStage } from "./Phones.tsx";
import { useRevealAll } from "./useReveal.ts";

type Filter = "All" | "Web" | "Mobile" | "Backend";

const filters: readonly Filter[] = ["All", "Web", "Mobile", "Backend"];

type SmallProject = {
  num: string;
  k: string;
  title: string;
  text: string;
  tags: readonly string[];
  image: string;
  href: string;
  category: Exclude<Filter, "All">;
};

const smallProjects: readonly SmallProject[] = [
  {
    num: "04",
    k: "Web · Front-end",
    title: "Glowing Skincare",
    text: "A responsive skincare storefront with a hero banner, collections and product grids.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: glowing,
    href: "https://shereeenashraf.github.io/Glowing_website/",
    category: "Web",
  },
  {
    num: "05",
    k: "Full-stack · Django",
    title: "Boutique E-Commerce",
    text: "A Django online store for women’s fashion, with a catalog, cart and checkout.",
    tags: ["Django", "Python", "Bootstrap"],
    image: boutique,
    href: "https://github.com/ShereeenAshraf/Ecommerce-websit",
    category: "Web",
  },
  {
    num: "06",
    k: "Web app · Django",
    title: "Feane Restaurant",
    text: "A Django restaurant website with a menu filtered by category and a table booking form.",
    tags: ["Django", "Python", "Bootstrap"],
    image: feane,
    href: "https://github.com/ShereeenAshraf/Fast_food_websit_django",
    category: "Web",
  },
  {
    num: "07",
    k: "Game · Mobile",
    title: "Rocket Breaker",
    text: "An Expo game: swipe a rocket, fire a neon beam, and break falling rocks.",
    tags: ["React Native", "Expo", "TypeScript"],
    image: rocket,
    href: "https://github.com/ShereeenAshraf/RocketBreaker",
    category: "Mobile",
  },
  {
    num: "08",
    k: "Web app",
    title: "Restaurant Experience",
    text: "A React and Bootstrap page of dishes, with photos, prep times and prices.",
    tags: ["React", "Bootstrap"],
    image: restaurant,
    href: "https://github.com/ShereeenAshraf/Restrant_React",
    category: "Web",
  },
  {
    num: "09",
    k: "Web app",
    title: "Prayer Times",
    text: "A React page of prayer times for Egyptian cities, loaded from the Aladhan API.",
    tags: ["React", "API"],
    image: prayer,
    href: "https://github.com/ShereeenAshraf/React_Prayer_Api",
    category: "Web",
  },
  {
    num: "10",
    k: "Backend API",
    title: "E-commerce API",
    text: "A Django REST API for products, reviews, orders and user accounts.",
    tags: ["Python", "Django", "DRF"],
    image: api,
    href: "https://github.com/ShereeenAshraf/Django_Ecommerce_API_Project",
    category: "Backend",
  },
  {
    num: "11",
    k: "Landing page",
    title: "Cake & Coffee",
    text: "An animated landing page whose hero images move with the pointer.",
    tags: ["HTML", "CSS", "GSAP"],
    image: cafe,
    href: "https://github.com/ShereeenAshraf/cake-coffie_landing-page",
    category: "Web",
  },
];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  useRevealAll(filter);

  const showExpertex = filter === "All" || filter === "Web";
  const showCompany = filter === "All" || filter === "Mobile";
  const visible = smallProjects.filter((project) => filter === "All" || project.category === filter);
  const lead = filter === "All" ? visible.slice(0, 6) : visible;
  const tail = filter === "All" ? visible.slice(6) : [];

  return (
    <section className="pj" id="work">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="kick">02 — Selected work</div>
            <Wipe text="Projects" />
            <p className="sub">
              Web platforms, mobile apps and personal projects I’ve built — each with its screens, what it is, and the
              tools behind it.
            </p>
          </div>
          <div className="tabs" role="tablist" aria-label="Project filters">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                className={filter === item ? "tab on" : "tab"}
                onClick={() => setFilter(item)}
              >
                {item === "All" ? "All 11" : item}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite">
          {showExpertex ? (
            <article className="card2 exp reveal">
              <div className="vis">
                <div className="shot">
                  <div className="bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <img src={expertex} alt="Expertex AI website" />
                </div>
              </div>
              <div className="tx">
                <div className="lab">
                  <span className="num">01</span>
                  <span className="k">Web platform · Team project</span>
                </div>
                <h3>Expertex AI</h3>
                <p className="desc">
                  Team front-end work on the Expertex AI web platform for AI product photography and video ads.
                </p>
                <div className="tags">
                  <span className="tag2">React</span>
                  <span className="tag2">TypeScript</span>
                  <span className="tag2">Figma</span>
                  <span className="tag2">Private code</span>
                </div>
                <a className="ln" href={profile.expertex} target="_blank" rel="noreferrer">
                  Live demo <span className="nudge">↗</span>
                </a>
              </div>
            </article>
          ) : null}

          {showCompany ? (
            <>
              <div className="conf-head">
                <div className="lock" aria-hidden="true">
                  <LockIcon />
                </div>
                <div>
                  <h4>Mobile apps — company projects</h4>
                  <p>
                    Built with a team. Product names, real screens and internal details stay private, so these are shown
                    as generic illustrations.
                  </p>
                </div>
              </div>

              <article className="card2 mob2 reveal">
                <div className="tx">
                  <div className="badge">
                    <LockIcon />
                    Confidential · Company project
                  </div>
                  <div className="lab">
                    <span className="num">02</span>
                    <span className="k">Mobile app · Medical</span>
                  </div>
                  <h3>AI Medical Assistant</h3>
                  <p className="desc">
                    A mobile medical assistant: upload a photo of a lab result or an X-ray, and it examines it and
                    explains what it shows, like a doctor. You can keep chatting and ask for more details.
                  </p>
                  <div className="cnote">
                    Details can’t be shared — this app belongs to a company. The screens shown are generic
                    illustrations, not the real product.
                  </div>
                  <WorkedOn />
                  <div className="tags">
                    <span className="tag2">React Native</span>
                    <span className="tag2">TypeScript</span>
                    <span className="tag2">AI</span>
                  </div>
                </div>
                <ChatStage />
              </article>

              <article className="card2 mob2 rev reveal">
                <StoreStage />
                <div className="tx">
                  <div className="badge">
                    <LockIcon />
                    Confidential · Company project
                  </div>
                  <div className="lab">
                    <span className="num">03</span>
                    <span className="k">Mobile app · E-commerce</span>
                  </div>
                  <h3>Fashion Store App</h3>
                  <p className="desc">A mobile shopping app for a fashion brand.</p>
                  <div className="cnote">
                    Details can’t be shared — this app belongs to a company. The screens shown are generic
                    illustrations, not the real product.
                  </div>
                  <WorkedOn />
                  <div className="tags">
                    <span className="tag2">React Native</span>
                    <span className="tag2">TypeScript</span>
                  </div>
                </div>
              </article>
            </>
          ) : null}

          {visible.length > 0 ? (
            <>
              <div className="grp">
                <h4>Web &amp; personal projects</h4>
                <p>Built and shared publicly on GitHub</p>
              </div>
              <div className="grid3">
                {lead.map((project) => (
                  <SmallCard key={project.num} project={project} />
                ))}
              </div>
              {tail.length > 0 ? (
                <div className="last2">
                  {tail.map((project) => (
                    <SmallCard key={project.num} project={project} />
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function WorkedOn() {
  return (
    <div className="what">
      <small>What I worked on</small>
      <ul>
        <li>Built the app from scratch</li>
        <li>Front-end development in React Native &amp; TypeScript</li>
        <li>Building app screens and UI components</li>
      </ul>
    </div>
  );
}

function SmallCard({ project }: { project: SmallProject }) {
  return (
    <a className="card2 pc reveal" href={project.href} target="_blank" rel="noreferrer">
      <div className="im">
        <img src={project.image} alt="" />
      </div>
      <div className="bd">
        <div className="lab">
          <span className="num">{project.num}</span>
          <span className="k">{project.k}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span className="tag2" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}
