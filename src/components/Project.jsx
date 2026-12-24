import { FaGithub } from "react-icons/fa";
import { SKILLS_TO_TITLES } from "../utils/constants";

export default function Project({ project }) {
  const skillsListElements = project.skills
    .filter((skill) => SKILLS_TO_TITLES[skill])
    .map((skill) => {
      const { title, icon: Icon } = SKILLS_TO_TITLES[skill];
      return (
        <li key={skill}>
          <Icon title={title} role="img" />
        </li>
      );
    });

  return (
    <div className="project--container">
      <h3>{project.title}</h3>
      <img src={project.imageUrl} alt={project.title} />
      <p>{project.description}</p>
      <ul>{skillsListElements}</ul>
      <div className="project--links">
        <a href={project.url} target="_blank" rel="noreferrer">
          <span>Website</span>
        </a>
        {project.gitHubUrl && (
          <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
            GitHub <FaGithub aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
