import EmptyState from "../common/EmptyState";
import {
  SKILLS_EMPTY,
  SKILLS_GRID,
  SKILLS_HEADER,
  SKILL_CARD,
  SKILL_CARD_EMPTY,
  SKILL_CARD_HEADER,
  SKILL_CATEGORY_TITLE,
  SKILL_CHIP,
  SKILL_ICON,
  SKILL_ICON_BOX,
  SKILL_LEVEL,
  SKILL_LIST,
} from "../../styles/SkillsStyles";
import {
  SECTION,
  SECTION_LABEL,
  SECTION_TITLE,
} from "../../styles/SectionStyles";
import { getCategoryIcon } from "../../utils/categoryIcons";
import { EMPTY_SECTION_MESSAGE } from "../../utils/labels";

export const Skills = ({ skillCategories }) => (
  <section id="skills" className={SECTION}>
    <div className={SKILLS_HEADER}>
      <div>
        <p className={SECTION_LABEL}>04 / Capabilities</p>
        <h2 className={SECTION_TITLE}>Technical stack & skills</h2>
      </div>
    </div>
    <div className={SKILLS_GRID}>
      {skillCategories.length === 0 && (
        <div className={SKILLS_EMPTY}>
          <EmptyState />
        </div>
      )}
      {skillCategories.map((category) => {
        const Icon = getCategoryIcon(category.icon);
        return (
          <article key={category.id} className={SKILL_CARD}>
            <div className={SKILL_CARD_HEADER}>
              <span className={SKILL_ICON_BOX}>
                <Icon className={SKILL_ICON} />
              </span>
              <h3 className={SKILL_CATEGORY_TITLE}>{category.title}</h3>
            </div>
            {category.skills.length === 0 ? (
              <p className={SKILL_CARD_EMPTY}>{EMPTY_SECTION_MESSAGE}</p>
            ) : (
              <ul className={SKILL_LIST}>
                {category.skills.map((skill) => (
                  <li key={skill.id} className={SKILL_CHIP}>
                    <span>{skill.name}</span>
                    {skill.level && (
                      <span className={SKILL_LEVEL}>· {skill.level}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  </section>
);

export default Skills;
