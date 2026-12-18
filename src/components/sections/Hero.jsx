import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  HERO_ACTIONS,
  HERO_CARD,
  HERO_CARD_COLUMN,
  HERO_GRID,
  HERO_HIGHLIGHTS,
  HERO_HIGHLIGHTS_TITLE,
  HERO_HIGHLIGHT_LABEL,
  HERO_HIGHLIGHT_ROW,
  HERO_HIGHLIGHT_TEXT,
  HERO_HIGHLIGHT_VALUE,
  HERO_MONOGRAM_BODY,
  HERO_MONOGRAM_BOX,
  HERO_MONOGRAM_FOOTER,
  HERO_MONOGRAM_HEADER,
  HERO_MONOGRAM_HINT,
  HERO_MONOGRAM_ICON,
  HERO_MONOGRAM_LABEL,
  HERO_MONOGRAM_TEXT,
  HERO_NAME,
  HERO_NAME_EMPTY,
  HERO_PORTRAIT,
  HERO_PRIMARY_ACTION,
  HERO_ROLE_BADGE,
  HERO_ROLE_DOT,
  HERO_SECONDARY_ACTION,
  HERO_TAGLINE,
  HERO_TEXT,
} from "../../styles/HeroStyles";
import { SECTION } from "../../styles/SectionStyles";
import { getInitials } from "../../utils/helpers";
import { EMPTY_SECTION_MESSAGE } from "../../utils/labels";
import { useTilt } from "../../utils/useTilt";

export const Hero = ({ profile, projectCount, skillCategoryCount }) => {
  const { elementRef, handleMouseMove, handleMouseLeave } = useTilt();
  const initials = getInitials(profile.fullName).split("").join(" · ");

  return (
    <section id="home" className={`${SECTION} lg:py-32`}>
      <div className={HERO_GRID}>
        <div className={HERO_TEXT}>
          {profile.role && (
            <div className={HERO_ROLE_BADGE}>
              <span className={HERO_ROLE_DOT} />
              <span>{profile.role}</span>
            </div>
          )}
          <h1
            className={`${HERO_NAME} ${profile.fullName ? "" : HERO_NAME_EMPTY}`}
          >
            {profile.fullName || EMPTY_SECTION_MESSAGE}
          </h1>
          {profile.tagline && <p className={HERO_TAGLINE}>{profile.tagline}</p>}
          <div className={HERO_ACTIONS}>
            <a href="#projects" className={HERO_PRIMARY_ACTION}>
              <span>Explore projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contact" className={HERO_SECONDARY_ACTION}>
              <span>Get in touch</span>
            </a>
          </div>
        </div>

        <div className={HERO_CARD_COLUMN}>
          <div
            ref={elementRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={HERO_CARD}
          >
            {profile.portrait ? (
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.fullName}`}
                className={HERO_PORTRAIT}
              />
            ) : (
              <div className={HERO_MONOGRAM_BOX}>
                <div className={HERO_MONOGRAM_HEADER}>
                  <span className={HERO_MONOGRAM_LABEL}>Identity monogram</span>
                  <Sparkles className={HERO_MONOGRAM_ICON} />
                </div>
                <div className={HERO_MONOGRAM_BODY}>
                  <span className={HERO_MONOGRAM_TEXT}>{initials || "—"}</span>
                  <p className={HERO_MONOGRAM_HINT}>
                    Optional portrait, added by the owner
                  </p>
                </div>
                <div className={HERO_MONOGRAM_FOOTER}>
                  {profile.role || EMPTY_SECTION_MESSAGE}
                </div>
              </div>
            )}

            <div className={HERO_HIGHLIGHTS}>
              <p className={HERO_HIGHLIGHTS_TITLE}>Selected highlights</p>
              <div className={HERO_HIGHLIGHT_ROW}>
                <span className={HERO_HIGHLIGHT_LABEL}>Projects</span>
                <span className={HERO_HIGHLIGHT_VALUE}>{projectCount}</span>
              </div>
              <div className={HERO_HIGHLIGHT_ROW}>
                <span className={HERO_HIGHLIGHT_LABEL}>Skill domains</span>
                <span className={HERO_HIGHLIGHT_VALUE}>
                  {skillCategoryCount}
                </span>
              </div>
              <div className={HERO_HIGHLIGHT_ROW}>
                <span className={HERO_HIGHLIGHT_LABEL}>Location</span>
                <span className={HERO_HIGHLIGHT_TEXT}>
                  {profile.location || "—"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
