import {
  education,
  experience,
  family,
  partnerFacts,
  personalFacts,
  qualities,
} from "@/lib/biodata";
import {
  education as anonymousEducation,
  experience as anonymousExperience,
  family as anonymousFamily,
  partnerFacts as anonymousPartnerFacts,
  personalFacts as anonymousPersonalFacts,
  qualities as anonymousQualities,
} from "@/lib/biodata_anonymous";
import portrait from "@/public/Sharif-passport-photo.jpg";
import Image from "next/image";
import type { ReactNode } from "react";
import { EditButton } from "./EditButton";
import { PrintButton } from "./PrintButton";
import styles from "./biodata.module.css";

function Editable({
  as: Tag = "span",
  className,
  children,
}: {
  as?: "span" | "p" | "h1" | "td" | "div" | "ul";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={className} contentEditable={false} suppressContentEditableWarning>
      {children}
    </Tag>
  );
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={styles.fact}>
      <span className={styles.label}>{label}</span>
      <Editable className={styles.value}>{value}</Editable>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function BiodataDocument({ editable = false, anonymous = false }: { editable?: boolean; anonymous?: boolean }) {
  const displayName = anonymous ? "[Name Withheld]" : "Kazi Shariful Islam";
  const displaySubtitle = anonymous ? "Software Engineer · Graduate" : "Self-taught Software Engineer · Honours Graduate";
  const displayLocation = anonymous ? "Dhaka, Bangladesh" : "Mirpur, Dhaka · Originally from Brahmanpara, Cumilla";
  const displayPresentAddress = anonymous ? "Dhaka, Bangladesh" : "Mirpur, Dhaka";
  const displayPermanentAddress = anonymous ? "Bangladesh" : "Brahmanpara, Cumilla";
  const displayPhone = anonymous ? "[Phone Number Withheld]" : "+8801612178331";
  const displayEmail = anonymous ? "talk2sayem@gmail.com" : "sharifuli.dev@gmail.com";
  const displayGuardianPhone = anonymous ? "[Guardian Phone Withheld]" : "01922512001";

  const currentPersonalFacts = anonymous ? anonymousPersonalFacts : personalFacts;
  const currentEducation = anonymous ? anonymousEducation : education;
  const currentExperience = anonymous ? anonymousExperience : experience;
  const currentFamily = anonymous ? anonymousFamily : family;
  const currentPartnerFacts = anonymous ? anonymousPartnerFacts : partnerFacts;
  const currentQualities = anonymous ? anonymousQualities : qualities;

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        {editable ? <EditButton /> : null}
        <PrintButton />
      </div>
      {editable ? (
        <p id="biodata-hint" className={styles.hint}>
          Edit text in place, then print or save as PDF.
        </p>
      ) : null}

      <main id="biodata" className={styles.document}>
        {anonymous && (
          <div className={styles.anonymousBanner}>
            <span className={styles.anonymousBannerText}>⚠️ Anonymous Mode - Personal Information Withheld</span>
          </div>
        )}
        <section className={styles.page}>
          <header className={styles.hero}>
            <div>
              <div className={styles.eyebrow}>Personal · Educational · Professional & Family Profile</div>
              <Editable as="h1">{displayName}</Editable>
              <Editable as="p">{displaySubtitle}</Editable>
              <Editable as="p">{displayLocation}</Editable>
            </div>
            {anonymous ? (
              <div className={styles.portrait} role="img" aria-label="Portrait withheld" />
            ) : portrait ? (
              <Image width={200} height={260} className={styles.portrait} src={portrait.src} alt="Kazi Shariful Islam portrait" />
            ) : (
              <div className={styles.portrait} role="img" aria-label="Kazi Shariful Islam portrait" />
            )}
          </header>

          <div className={styles.content}>
            <Section title="Personal Information">
              <div className={styles.facts}>
                {currentPersonalFacts.map((fact) => (
                  <Fact key={fact.label} label={fact.label} value={fact.value} />
                ))}
              </div>
            </Section>

            <Section title="Address">
              <div className={styles.twoCol}>
                <div className={styles.address}>
                  <span className={styles.label}>Present address</span>
                  <Editable className={styles.value}>{displayPresentAddress}</Editable>
                </div>
                <div className={styles.address}>
                  <span className={styles.label}>Permanent address</span>
                  <Editable className={styles.value}>{displayPermanentAddress}</Editable>
                </div>
              </div>
            </Section>

            <Section title="Education">
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Qualification</th>
                    <th>Institution</th>
                    <th>Session</th>
                  </tr>
                </thead>
                <tbody>
                  {currentEducation.map((row) => (
                    <tr key={row.qualification}>
                      <Editable as="td">{row.qualification}</Editable>
                      <Editable as="td">{row.institution}</Editable>
                      <Editable as="td">{row.session}</Editable>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section title="Professional Background">
              <Editable as="p" className={styles.intro}>
                A self-taught software engineer who transitioned into the technology industry in 2022, with
                experience in full-stack and frontend development and collaboration with local and international
                teams.
              </Editable>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Organization</th>
                    <th>Period</th>
                  </tr>
                </thead>
                <tbody>
                  {currentExperience.map((row) => (
                    <tr key={`${row.role}-${row.period}`}>
                      <Editable as="td">{row.role}</Editable>
                      <Editable as="td">{row.organization}</Editable>
                      <Editable as="td">{row.period}</Editable>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          </div>
        </section>

        <section className={styles.page}>
          <div className={styles.content}>
            <Section title="Family Background">
              <table className={styles.family}>
                <tbody>
                  {currentFamily.map((row) => (
                    <tr key={row.label}>
                      <th>{row.label}</th>
                      <Editable as="td">{row.value}</Editable>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section title="Religious Values & Outlook">
              <Editable as="p" className={styles.intro}>
                A practicing Muslim and strive to observe the five daily prayers regularly. I value honesty,
                modesty, mutual respect, and responsibility in personal and family life. I believe a strong
                marriage is built on faith, trust, compassion, understanding, and shared commitment.
              </Editable>
            </Section>

            <Section title="Expectations for My Life Partner">
              <div className={styles.partnerFacts}>
                {currentPartnerFacts.map((fact) => (
                  <Fact key={fact.label} label={fact.label} value={fact.value} />
                ))}
              </div>
              <p className={`${styles.label} ${styles.qualitiesLabel}`}>Desired qualities</p>
              <Editable as="ul">
                {currentQualities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Editable>
              <Editable as="div" className={styles.statement}>
                &ldquo;I hope to build a peaceful, faith-centered family grounded in mutual respect, trust,
                companionship, and support.&rdquo;
              </Editable>
            </Section>

            <Section title="Contact">
              <div className={styles.contact}>
                {anonymous ? (
                  <>
                    <Fact label="Personal phone" value={displayPhone} />
                    <Fact label="Email" value={displayEmail} />
                    <Fact label="Guardian (father)" value={displayGuardianPhone} />
                  </>
                ) : (
                  <>
                    <Fact
                      label="Personal phone"
                      value={<a target="_blank" href="https://wa.me/+8801612178331?text=Hi%2C%20I'm%20interested%20in%20your%20biodata">+8801612178331</a>}
                    />
                    <Fact
                      label="Email"
                      value={<a href="mailto:sharifuli.dev@gmail.com">sharifuli.dev@gmail.com</a>}
                    />
                    <Fact label="Guardian (father)" value={<a href="tel:01922512001">01922512001</a>} />
                  </>
                )}
              </div>
            </Section>

            <Editable as="p" className={styles.intro}>
              Families interested in proceeding further may contact me or my guardian for additional information
              and discussion.
            </Editable>
          </div>
        </section>
      </main>
    </div>
  );
}
