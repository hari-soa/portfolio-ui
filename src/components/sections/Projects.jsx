import { useState } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import EmptyState from "../common/EmptyState";
import ProjectModal from "../modals/ProjectModal";
import {
  FILTER_BUTTON_ACTIVE,
  FILTER_BUTTON_INACTIVE,
  FILTER_GROUP,
  PROJECTS_FILTER_EMPTY,
  PROJECTS_GRID,
  PROJECTS_HEADER,
  PROJECT_BODY,
  PROJECT_CARD,
  PROJECT_DETAILS_BUTTON,
  PROJECT_DETAILS_ICON,
  PROJECT_FOOTER,
  PROJECT_IMAGE,
  PROJECT_META,
  PROJECT_PERIOD,
  PROJECT_PLACEHOLDER,
  PROJECT_PLACEHOLDER_ICON,
  PROJECT_PLACEHOLDER_TEXT,
  PROJECT_STATUS_BADGE,
  PROJECT_SUMMARY,
  PROJECT_TAG,
  PROJECT_TAGS,
  PROJECT_THUMBNAIL,
  PROJECT_TITLE,
} from "../../styles/ProjectsStyles";
import {
  SECTION,
  SECTION_LABEL,
  SECTION_TITLE,
} from "../../styles/SectionStyles";
import { ALL_PROJECTS_FILTER, PROJECT_STATUS_LABELS } from "../../utils/labels";
import {
  PROJECT_FILTERS,
  STATUS_BADGE_CLASSES,
  getFilterLabel,
} from "../../utils/projectStatus";

export const Projects = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState(ALL_PROJECTS_FILTER);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const filteredProjects =
    activeFilter === ALL_PROJECTS_FILTER
      ? projects
      : projects.filter((project) => project.status === activeFilter);
  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) || null;

  return (
    <section id="projects" className={SECTION}>
      <div className={PROJECTS_HEADER}>
        <div>
          <p className={SECTION_LABEL}>06 / Selected Work</p>
          <h2 className={SECTION_TITLE}>Projects & engineering builds</h2>
        </div>
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className={FILTER_GROUP}
        >
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={
                activeFilter === filter
                  ? FILTER_BUTTON_ACTIVE
                  : FILTER_BUTTON_INACTIVE
              }
            >
              {getFilterLabel(filter)}
            </button>
          ))}
        </div>
      </div>

      {projects.length === 0 && <EmptyState />}
      {projects.length > 0 && filteredProjects.length === 0 && (
        <p className={PROJECTS_FILTER_EMPTY}>
          No projects match the "{getFilterLabel(activeFilter)}" filter.
        </p>
      )}

      {filteredProjects.length > 0 && (
        <div className={PROJECTS_GRID}>
          {filteredProjects.map((project) => (
            <article key={project.id} className={PROJECT_CARD}>
              <div>
                <div className={PROJECT_THUMBNAIL}>
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} interface preview`}
                      loading="lazy"
                      className={PROJECT_IMAGE}
                    />
                  ) : (
                    <div className={PROJECT_PLACEHOLDER}>
                      <FolderGit2 className={PROJECT_PLACEHOLDER_ICON} />
                      <span className={PROJECT_PLACEHOLDER_TEXT}>
                        Interface preview placeholder
                      </span>
                    </div>
                  )}
                  <span
                    className={`${PROJECT_STATUS_BADGE} ${STATUS_BADGE_CLASSES[project.status]}`}
                  >
                    {PROJECT_STATUS_LABELS[project.status]}
                  </span>
                </div>
                <div className={PROJECT_BODY}>
                  <div className={PROJECT_META}>
                    <span>{project.role}</span>
                    {project.period && (
                      <span className={PROJECT_PERIOD}>{project.period}</span>
                    )}
                  </div>
                  <h3 className={PROJECT_TITLE}>{project.title}</h3>
                  {project.shortSummary && (
                    <p className={PROJECT_SUMMARY}>{project.shortSummary}</p>
                  )}
                  {project.tags.length > 0 && (
                    <div className={PROJECT_TAGS}>
                      {project.tags.map((tag) => (
                        <span key={tag} className={PROJECT_TAG}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className={PROJECT_FOOTER}>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={PROJECT_DETAILS_BUTTON}
                >
                  <span>View project</span>
                  <ArrowUpRight className={PROJECT_DETAILS_ICON} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
};

export default Projects;
