import { GraduationCap } from "lucide-react";
import EmptyState from "../common/EmptyState";
import SectionHeader from "../common/SectionHeader";
import {
  EDUCATION_CARD,
  EDUCATION_CARD_HEADER,
  EDUCATION_DEGREE,
  EDUCATION_ICON,
  EDUCATION_INSTITUTION,
  EDUCATION_LIST,
  EDUCATION_MILESTONE,
  EDUCATION_PERIOD,
  EDUCATION_TITLE_ROW,
} from "../../styles/EducationStyles";
import { SECTION, SECTION_LAYOUT } from "../../styles/SectionStyles";

export const Education = ({ education }) => (
  <section id="education" className={SECTION}>
    <div className={SECTION_LAYOUT}>
      <SectionHeader label="02 / Academics" title="Education & academic years" />
      <div className={EDUCATION_LIST}>
        {education.length === 0 && <EmptyState />}
        {education.map((entry) => (
          <article key={entry.id} className={EDUCATION_CARD}>
            <div className={EDUCATION_CARD_HEADER}>
              <div className={EDUCATION_TITLE_ROW}>
                <GraduationCap className={EDUCATION_ICON} />
                <h3 className={EDUCATION_DEGREE}>{entry.degree}</h3>
              </div>
              {entry.period && (
                <span className={EDUCATION_PERIOD}>{entry.period}</span>
              )}
            </div>
            <p className={EDUCATION_INSTITUTION}>{entry.institution}</p>
            {entry.milestone && (
              <p className={EDUCATION_MILESTONE}>{entry.milestone}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
