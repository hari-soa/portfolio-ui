import { Award, FileText } from "lucide-react";
import EmptyState from "../common/EmptyState";
import SectionHeader from "../common/SectionHeader";
import {
  CERTIFICATIONS_LIST,
  CERTIFICATION_CARD,
  CERTIFICATION_CREDENTIAL,
  CERTIFICATION_DATE,
  CERTIFICATION_ICON,
  CERTIFICATION_INFO,
  CERTIFICATION_META,
  CERTIFICATION_NO_PDF,
  CERTIFICATION_PDF_BUTTON,
  CERTIFICATION_PDF_ICON,
  CERTIFICATION_TITLE,
  CERTIFICATION_TITLE_ROW,
} from "../../styles/CertificationsStyles";
import { SECTION, SECTION_LAYOUT } from "../../styles/SectionStyles";
import { openDataUrlInNewTab } from "../../utils/helpers";

export const Certifications = ({ certifications }) => (
  <section id="certifications" className={SECTION}>
    <div className={SECTION_LAYOUT}>
      <SectionHeader label="05 / Credentials" title="Certifications" />
      <div className={CERTIFICATIONS_LIST}>
        {certifications.length === 0 && <EmptyState />}
        {certifications.map((certification) => (
          <article key={certification.id} className={CERTIFICATION_CARD}>
            <div className={CERTIFICATION_INFO}>
              <div className={CERTIFICATION_TITLE_ROW}>
                <Award className={CERTIFICATION_ICON} />
                <h3 className={CERTIFICATION_TITLE}>{certification.title}</h3>
              </div>
              {(certification.issuer || certification.issuedDate) && (
                <p className={CERTIFICATION_META}>
                  {certification.issuer}
                  {certification.issuer && certification.issuedDate && " · "}
                  <span className={CERTIFICATION_DATE}>
                    {certification.issuedDate}
                  </span>
                </p>
              )}
              {certification.credentialId && (
                <p className={CERTIFICATION_CREDENTIAL}>
                  ID: {certification.credentialId}
                </p>
              )}
            </div>
            {certification.pdfData ? (
              <button
                type="button"
                onClick={() => openDataUrlInNewTab(certification.pdfData)}
                className={CERTIFICATION_PDF_BUTTON}
              >
                <FileText className={CERTIFICATION_PDF_ICON} />
                <span>View PDF</span>
              </button>
            ) : (
              <span className={CERTIFICATION_NO_PDF}>No PDF attached</span>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
