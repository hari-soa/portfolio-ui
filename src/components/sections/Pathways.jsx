import { Compass } from "lucide-react";
import EmptyState from "../common/EmptyState";
import SectionHeader from "../common/SectionHeader";
import {
  PATHWAYS_EMPTY,
  PATHWAYS_GRID,
  PATHWAY_CARD,
  PATHWAY_DESCRIPTION,
  PATHWAY_HEADER,
  PATHWAY_ICON,
  PATHWAY_PERIOD,
  PATHWAY_TITLE,
} from "../../styles/PathwaysStyles";
import { SECTION, SECTION_LAYOUT } from "../../styles/SectionStyles";

export const Pathways = ({ pathways }) => (
  <section id="pathways" className={SECTION}>
    <div className={SECTION_LAYOUT}>
      <SectionHeader label="03 / Progression" title="Background & learning paths" />
      <div className={PATHWAYS_GRID}>
        {pathways.length === 0 && (
          <div className={PATHWAYS_EMPTY}>
            <EmptyState />
          </div>
        )}
        {pathways.map((pathway) => (
          <article key={pathway.id} className={PATHWAY_CARD}>
            <div>
              <div className={PATHWAY_HEADER}>
                <Compass className={PATHWAY_ICON} />
                {pathway.period && (
                  <span className={PATHWAY_PERIOD}>{pathway.period}</span>
                )}
              </div>
              <h3 className={PATHWAY_TITLE}>{pathway.title}</h3>
              {pathway.description && (
                <p className={PATHWAY_DESCRIPTION}>{pathway.description}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Pathways;
