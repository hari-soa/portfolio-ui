import {
  SECTION_HEADER,
  SECTION_LABEL,
  SECTION_TITLE,
} from "../../styles/SectionStyles";

export const SectionHeader = ({ label, title }) => (
  <div className={SECTION_HEADER}>
    <p className={SECTION_LABEL}>{label}</p>
    <h2 className={SECTION_TITLE}>{title}</h2>
  </div>
);

export default SectionHeader;
