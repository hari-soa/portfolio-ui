import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import {
  MODAL_BACKDROP,
  MODAL_CLOSE,
  MODAL_CLOSE_ICON,
  MODAL_CONTENT,
  MODAL_DESCRIPTION,
  MODAL_IMAGE,
  MODAL_LINK,
  MODAL_LINKS,
  MODAL_LINK_ICON,
  MODAL_META,
  MODAL_META_BOX,
  MODAL_META_LABEL,
  MODAL_META_VALUE,
  MODAL_PANEL,
  MODAL_STATUS,
  MODAL_TAG,
  MODAL_TAGS,
  MODAL_TITLE,
} from "../../styles/ProjectModalStyles";
import { isHttpUrl } from "../../utils/helpers";
import { PROJECT_STATUS_LABELS } from "../../utils/labels";
import { STATUS_BADGE_CLASSES } from "../../utils/projectStatus";

export const ProjectModal = ({ project, onClose }) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasRepository = isHttpUrl(project.repoUrl);
  const hasDemo = isHttpUrl(project.demoUrl);

  return (
    <div
      className={MODAL_BACKDROP}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className={MODAL_PANEL} onClick={(event) => event.stopPropagation()}>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className={MODAL_CLOSE}
          aria-label="Close"
        >
          <X className={MODAL_CLOSE_ICON} />
        </button>

        {project.screenshot && (
          <img
            src={project.screenshot}
            alt={`${project.title} interface preview`}
            className={MODAL_IMAGE}
          />
        )}

        <div className={MODAL_CONTENT}>
          <div>
            <span
              className={`${MODAL_STATUS} ${STATUS_BADGE_CLASSES[project.status]}`}
            >
              {PROJECT_STATUS_LABELS[project.status]}
            </span>
            <h2 id="project-modal-title" className={MODAL_TITLE}>
              {project.title}
            </h2>
          </div>

          {(project.role || project.period) && (
            <div className={MODAL_META}>
              {project.role && (
                <div className={MODAL_META_BOX}>
                  <p className={MODAL_META_LABEL}>Role</p>
                  <p className={MODAL_META_VALUE}>{project.role}</p>
                </div>
              )}
              {project.period && (
                <div className={MODAL_META_BOX}>
                  <p className={MODAL_META_LABEL}>Period</p>
                  <p className={MODAL_META_VALUE}>{project.period}</p>
                </div>
              )}
            </div>
          )}

          {(project.fullDescription || project.shortSummary) && (
            <p className={MODAL_DESCRIPTION}>
              {project.fullDescription || project.shortSummary}
            </p>
          )}

          {project.tags.length > 0 && (
            <div className={MODAL_TAGS}>
              {project.tags.map((tag) => (
                <span key={tag} className={MODAL_TAG}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {(hasRepository || hasDemo) && (
            <div className={MODAL_LINKS}>
              {hasRepository && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={MODAL_LINK}
                >
                  <ExternalLink className={MODAL_LINK_ICON} />
                  <span>Source repository</span>
                </a>
              )}
              {hasDemo && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={MODAL_LINK}
                >
                  <ExternalLink className={MODAL_LINK_ICON} />
                  <span>Live demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
