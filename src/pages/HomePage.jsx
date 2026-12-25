import About from "../components/sections/About";
import Certifications from "../components/sections/Certifications";
import Education from "../components/sections/Education";
import Hero from "../components/sections/Hero";
import Pathways from "../components/sections/Pathways";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import { APP_MAIN } from "../styles/AppStyles";
import { SECTION_DIVIDER } from "../styles/SectionStyles";

export const HomePage = ({ portfolio }) => (
  <main className={APP_MAIN}>
    <Hero
      profile={portfolio.profile}
      projectCount={portfolio.projects.length}
      skillCategoryCount={portfolio.skillCategories.length}
    />
    <hr className={SECTION_DIVIDER} />
    <About profile={portfolio.profile} />
    <hr className={SECTION_DIVIDER} />
    <Education education={portfolio.education} />
    <hr className={SECTION_DIVIDER} />
    <Pathways pathways={portfolio.pathways} />
    <hr className={SECTION_DIVIDER} />
    <Skills skillCategories={portfolio.skillCategories} />
    <hr className={SECTION_DIVIDER} />
    <Certifications certifications={portfolio.certifications} />
    <hr className={SECTION_DIVIDER} />
    <Projects projects={portfolio.projects} />
  </main>
);

export default HomePage;
