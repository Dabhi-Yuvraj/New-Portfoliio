import {useEffect, useRef, useState} from "react";
import {person, projects, experience, education, skills} from "./content.js";
import {stopAt} from "./drive.js";
import Seats from "./Seats.jsx";

function useRoll() {
  const canvas = useRef(null);
  useEffect(() => {
    let gone = false, roll, stops = [0];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = () => roll?.go(stopAt(scrollY, stops));
    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight, narrow = innerWidth <= 800;
      stops = [...document.querySelectorAll("[data-ticket]")].map((el, i) => {
        const r = el.getBoundingClientRect(), y = r.top + scrollY;
        return i ? Math.min(max, narrow ? y - innerHeight * .45 : y + Math.min(r.height, innerHeight) / 2 - innerHeight / 2) : 0;
      });
      roll?.resize();
      move();
    };
    const fonts = document.fonts?.load("80px 'Dela Gothic One'").catch(() => {}) ?? Promise.resolve();
    Promise.all([import("./Roll.js"), fonts]).then(([{Roll}]) => {
      if (gone) return;
      roll = new Roll(canvas.current, calm);
      measure();
      document.documentElement.classList.add("has-roll");
    }).catch(() => {}); // Without WebGL the text takes the full width.
    const watch = window.ResizeObserver && new ResizeObserver(measure);
    watch?.observe(document.body);
    addEventListener("resize", measure);
    addEventListener("scroll", move, {passive: true});
    return () => { gone = true; watch?.disconnect(); removeEventListener("resize", measure); removeEventListener("scroll", move); roll?.dispose(); };
  }, []);
  return canvas;
}

const List = ({title, items}) => (
  <div>
    <h2>{title}</h2>
    <ul className="plain">{items.map(x => <li key={x.name}><strong>{x.name}</strong><br />{x.place}<br />{x.when}</li>)}</ul>
  </div>
);

export default function App() {
  const canvas = useRoll();
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(person.email).then(() => setCopied(true), () => {});
  return (
    <>
      <header>
        <a className="name" href="#top">{person.name}</a>
        <nav aria-label="Main">
          <a href="#ydtix">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button" href={person.resume} download>Download resume</a>
      </header>
      <main id="top">
        <div className="roll"><canvas ref={canvas} aria-hidden="true" /></div>
        <div className="words">
          <section className="hero" data-ticket>
            <h1>{person.name}</h1>
            <p className="kind">{person.role}</p>
            <p>{person.intro}</p>
            <a className="button" href="#ydtix">See the projects</a>
          </section>
          {projects.map(p => (
            <section key={p.id} id={p.id} data-ticket>
              <h2>{p.name}</h2>
              <p className="kind">{p.kind}{p.when && `, ${p.when}`}</p>
              <p>{p.text}</p>
              {p.more && <p>{p.more}</p>}
              <p><strong>{p.tech}</strong></p>
              {p.code && <a className="code" href={p.code}>View the code</a>}
              {p.id === "ydtix" && <Seats />}
            </section>
          ))}
          <section id="experience" data-ticket><List title="Experience" items={experience} /></section>
          <section id="skills" data-ticket>
            <h2>Skills</h2>
            <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <List title="Education" items={education} />
          </section>
          <section id="contact" data-ticket>
            <h2>Save me a seat on your team</h2>
            <a className="email" href={`mailto:${person.email}`}>{person.email}</a>
            <div className="actions">
              <button type="button" onClick={copy}>{copied ? "Email copied" : "Copy email"}</button>
              <a className="button" href={person.linkedin}>LinkedIn</a>
              <a className="button" href={person.github}>GitHub</a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
