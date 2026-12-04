import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-card" style={{ "--card-index": index }}>
      <div className="project-card-top">
        <span className="project-index">0{index + 1}</span>
        <span className="project-status">
          <span className="status-dot" />
          {project.status}
        </span>
      </div>
      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="tag-list">
        {project.technologies.map((technology) => (
          <span className="tag" key={technology}>
            {technology}
          </span>
        ))}
      </div>
      {expanded && <p className="project-details">{project.details}</p>}
      <button
        aria-expanded={expanded}
        className="text-button project-toggle"
        onClick={() => setExpanded((isExpanded) => !isExpanded)}
        type="button"
      >
        {expanded ? "Show less" : "Explore project"}
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <span className="project-card-arrow" aria-hidden="true">
        <ArrowUpRight size={20} />
      </span>
    </article>
  );
}
