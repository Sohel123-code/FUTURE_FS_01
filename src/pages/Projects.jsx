import React, { useState } from "react";
import {
  projects,
  basicProjects,
  hackathonProjects,
} from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import { PageHeading, ContactBanner } from "../components/Shared.jsx";
import Icon from "../components/Icon.jsx";

const filters = [
  { label: "All projects", key: "all", items: projects },
  {
    label: "AI & Machine Learning",
    key: "ai",
    items: projects.filter((project) =>
      project.tags.some((tag) => ["AI", "ML"].includes(tag)),
    ),
  },
  { label: "Hackathon builds", key: "hackathon", items: hackathonProjects },
  { label: "Experiments", key: "basic", items: basicProjects },
];

export default function Projects() {
  const [active, setActive] = useState("all");
  const [view, setView] = useState("Reel");
  const [current, setCurrent] = useState(0);
  const selected = filters.find((filter) => filter.key === active);
  return (
    <div className="container interior-page work-page">
      <PageHeading
        eyebrow="THE PROJECT COLLECTION"
        title="From “what if”"
        accent="to what’s next."
        description="A collection of things I’ve built — intelligent applications, hackathon experiments, and ideas that turned into something real."
      />
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            className={active === filter.key ? "filter active" : "filter"}
            key={filter.key}
            aria-pressed={active === filter.key}
            onClick={() => {
              setActive(filter.key);
              setCurrent(0);
            }}
          >
            {filter.label}
            <span>{filter.items.length}</span>
          </button>
        ))}
        <div className="view-switch" role="group" aria-label="Project view">
          {["Reel", "Grid"].map((mode) => (
            <button key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>
              {mode}
            </button>
          ))}
        </div>
      </div>
      <p className="results-count" role="status">
        {selected.items.length} projects · {selected.label}
      </p>
      <div
        className={view === "Reel" ? "project-reel" : "project-grid"}
        key={active + view}
        style={{ "--count": selected.items.length }}
      >
        {selected.items.map((project, index) => (
          view === "Reel" ? (
            <a
              key={project.title}
              className={current === index ? "is-current" : ""}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCurrent(index)}
              onFocus={() => setCurrent(index)}
            >
              {project.title}
              <small>{project.tags.join(" · ")}</small>
            </a>
          ) : <ProjectCard project={project} index={index} key={project.title} />
        ))}
        {view === "Reel" && selected.items.length > 0 && (
          <a className="reel-preview" href={selected.items[current].link}
            target="_blank" rel="noreferrer" aria-label={selected.items[current].title}>
            <img key={selected.items[current].title} src={selected.items[current].img} alt="" />
          </a>
        )}
      </div>
      <div className="github-note">
        <Icon name="github" size={25} />
        <p>There’s more behind the scenes.</p>
        <a
          href="https://github.com/Sohel123-code"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Explore my GitHub <Icon name="arrow" />
        </a>
      </div>
      <ContactBanner />
    </div>
  );
}
