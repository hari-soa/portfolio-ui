import { FOOTER_CONTAINER, FOOTER_TEXT } from "../../styles/FooterStyles";

export const Footer = ({ ownerName }) => (
  <footer className={FOOTER_CONTAINER}>
    <p className={FOOTER_TEXT}>
      © {new Date().getFullYear()} {ownerName || "Portfolio"}. All rights
      reserved.
    </p>
  </footer>
);

export default Footer;
