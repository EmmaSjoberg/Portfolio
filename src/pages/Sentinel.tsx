import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectSection from "../components/ProjectSection";
import { profile } from "../config";

const imageBase = "/images/Sentinel/";

const images = [
  "overview",
  "alerts",
  "detection-rules",
  "investigations",
  "event-explorer",
  "audit-log",
  "data-management",
];

const sections = [0, 1, 2, 3, 4, 5, 8, 9, 6, 7];

const galleries: Record<number, number[]> = {
  4: [1, 2],
  5: [3, 4, 5, 6],
};

export default function Sentinel() {
  const { t } = useTranslation();

  const section = (index: number, field: number) =>
    t(`sentinel.sections.${index}.${field}`);

  return (
    <div className="container page-content vehicle-study">
      <Link to="/projects" className="inline-link project-back-link">
        <ArrowLeft size={16} />
        {t("sentinel.back")}
      </Link>

      <div className="page-intro project-intro">
        <h1>
          Sentinel<em>.</em>
        </h1>

        <p>{t("sentinel.description")}</p>

        <a
          className="inline-link"
          href={`${profile.github}/Sentinel`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("sentinel.github")}
          <ArrowUpRight size={17} />
        </a>
      </div>

      <img
        className="vehicle-hero-image"
        src={`${imageBase}overview.png`}
        alt={t("sentinel.alt")}
      />

      <div className="project-meta">
        {[0, 2, 4, 6].map((index) => (
          <span key={index}>
            <strong>{t(`sentinel.meta.${index}`)}</strong>
            {t(`sentinel.meta.${index + 1}`)}
          </span>
        ))}
      </div>

      {sections.map((index, position) => (
        <ProjectSection
          key={index}
          eyebrow={`${String(position + 1).padStart(2, "0")} / ${section(index, 0)}`}
          title={section(index, 1)}
        >
          <p>{section(index, 2)}</p>

          {index === 2 && (
            <ul>
              {Array.from({ length: 6 }, (_, i) => (
                <li key={i}>{t(`sentinel.requirements.${i}`)}</li>
              ))}
            </ul>
          )}

          <p>{section(index, 3)}</p>

          {galleries[index] && (
            <div className="vehicle-gallery">
              {galleries[index].map((image) => (
                <figure key={image}>
                  <img
                    loading="lazy"
                    src={`${imageBase}${images[image]}.png`}
                    alt={t(`sentinel.captions.${image}`)}
                  />

                  <figcaption>{t(`sentinel.captions.${image}`)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </ProjectSection>
      ))}
    </div>
  );
}
