import About from "../components/sections/About";
import Education from "../components/sections/Education";
import Hero from "../components/sections/Hero";
import Pathways from "../components/sections/Pathways";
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
  </main>
);

export default HomePage;
