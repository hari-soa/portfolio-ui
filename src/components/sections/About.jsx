import EmptyState from "../common/EmptyState";
import SectionHeader from "../common/SectionHeader";
import {
  ABOUT_APPROACH,
  ABOUT_APPROACH_TITLE,
  ABOUT_BIO,
  ABOUT_CONTENT,
  ABOUT_INTERESTS_GRID,
  ABOUT_INTERESTS_TITLE,
  ABOUT_INTEREST_CARD,
  ABOUT_INTEREST_INDEX,
  ABOUT_INTEREST_TEXT,
} from "../../styles/AboutStyles";
import { SECTION, SECTION_LAYOUT } from "../../styles/SectionStyles";

export const About = ({ profile }) => {
  const hasContent =
    profile.bio || profile.approach || profile.interests.length > 0;

  return (
    <section id="about" className={SECTION}>
      <div className={SECTION_LAYOUT}>
        <SectionHeader label="01 / Profile" title="About & approach" />
        <div className={ABOUT_CONTENT}>
          {!hasContent && <EmptyState />}
          {profile.bio && <p className={ABOUT_BIO}>{profile.bio}</p>}
          {profile.approach && (
            <div>
              <h3 className={ABOUT_APPROACH_TITLE}>Engineering approach</h3>
              <p className={ABOUT_APPROACH}>{profile.approach}</p>
            </div>
          )}
          {profile.interests.length > 0 && (
            <div>
              <h3 className={ABOUT_INTERESTS_TITLE}>Core areas of interest</h3>
              <div className={ABOUT_INTERESTS_GRID}>
                {profile.interests.map((interest, index) => (
                  <div key={interest} className={ABOUT_INTEREST_CARD}>
                    <span className={ABOUT_INTEREST_INDEX}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={ABOUT_INTEREST_TEXT}>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
