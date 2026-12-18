import About from "../components/sections/About";
import Hero from "../components/sections/Hero";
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
  </main>
);

export default HomePage;
