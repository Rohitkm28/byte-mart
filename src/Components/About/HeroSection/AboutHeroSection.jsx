import { useTranslation } from "react-i18next";
import { womenShopping } from "src/Assets/Images/Images";
import s from "./AboutHeroSection.module.scss";

const AboutHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className={s.heroSection}>
      <div className={s.content}>
        <span className={s.badge}>{t("aboutPage.heroSection.badge")}</span>
        
        <h1 className={s.title}>
          {t("aboutPage.heroSection.heading")}
        </h1>

        <div className={s.description}>
          <p className={s.paragraph}>
            {t("aboutPage.heroSection.paragraphOne")}
          </p>
          <p className={s.paragraph}>
            {t("aboutPage.heroSection.paragraphTwo")}
          </p>
        </div>

        <div className={s.stats}>
          <div className={s.statItem}>
            <span className={s.statNumber}>10+</span>
            <span className={s.statLabel}>
              {t("aboutPage.heroSection.yearsExperience")}
            </span>
          </div>
          <div className={s.statDivider} />
          <div className={s.statItem}>
            <span className={s.statNumber}>50k+</span>
            <span className={s.statLabel}>
              {t("aboutPage.heroSection.happyCustomers")}
            </span>
          </div>
          <div className={s.statDivider} />
          <div className={s.statItem}>
            <span className={s.statNumber}>100+</span>
            <span className={s.statLabel}>
              {t("aboutPage.heroSection.brands")}
            </span>
          </div>
        </div>

        <div className={s.ctaContainer}>
          <button className={s.primaryButton}>
            {t("aboutPage.heroSection.learnMore")}
          </button>
          <button className={s.secondaryButton}>
            {t("aboutPage.heroSection.contactUs")}
          </button>
        </div>
      </div>

      <div className={s.imgHolder}>
        <div className={s.imageWrapper}>
          <img
            src={womenShopping}
            alt={t("aboutPage.heroSection.imageAlt")}
            className={s.image}
            loading="eager"
          />
          <div className={s.experienceBadge}>
            <span className={s.experienceYears}>10</span>
            <span className={s.experienceText}>
              {t("aboutPage.heroSection.yearsOfExcellence")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;