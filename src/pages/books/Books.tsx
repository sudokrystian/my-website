import { useTranslation } from "react-i18next";
import { useLanguage } from "../../shared/language/language";
import { useLayoutEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import frontcover from "../../assets/books/front_cover_min.jpg";
import bookPdf from "../../assets/books/IslandOfPeace.pdf";
import bookEpub from "../../assets/books/IslandOfPeace.epub";
import CastleWisps from "./components/CastleWisps";

import "./styles/books.scss";

export default function Books() {
  const { url } = useLanguage();
  const { t } = useTranslation("books");
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="books-page orbit-page">
      <PageMeta title={t("title")} description={t("description")} />
      <div className="book-content">
        <header className="book-hero">
          <CastleWisps />
          <Link className="book-back" to={url("/projects#books")}>
            <FiArrowLeft aria-hidden="true" /> {t("back")}
          </Link>
          <div className="book-heading">
            <p className="book-series">{t("series")}</p>
            <h1>{t("title")}</h1>
            <p className="book-author">{t("author")}</p>
          </div>
        </header>
        <div className="book-details">
          <img
            className="book-cover"
            src={frontcover}
            alt={t("coverAlt")}
            width="401"
            height="600"
          />
          <section className="book-synopsis">
            <h2>{t("about")}</h2>
            {t("synopsis")
              .split("\n\n")
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
          </section>
          <div className="download-buttons">
            <a
              href={bookPdf}
              className="download-btn download-pdf"
              title={t("pdf.title")}
            >
              {t("pdf.label")}
            </a>
            <a
              href={bookEpub}
              className="download-btn download-epub"
              title={t("epub.title")}
            >
              {t("epub.label")}
            </a>
          </div>
        </div>
        <div className="book-ornament" aria-hidden="true">
          ✦
        </div>
        <div className="book-actions">
          <div className="book-reviews">
            <p className="reviews-title">{t("reviews")}</p>
            <ul className="reviews-list">
              <li>
                <a
                  href="https://www.goodreads.com/book/show/242755282-island-of-peace"
                  className="review-link goodreads-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Goodreads
                </a>
              </li>
              <li>
                <a
                  href="https://www.amazon.com/Island-Peace-Riftborn-Saga-Book-ebook/dp/B0FW7Y7WM6/"
                  className="review-link amazon-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Amazon
                </a>
              </li>
            </ul>
          </div>

          <div className="donation-section">
            <p className="donation-text">{t("support")}</p>
            <div className="donation-links">
              <a
                href="http://paypal.me/krystian963dev"
                className="donation-link paypal"
                title={t("paypal")}
              >
                PayPal
              </a>
              <a
                href="https://www.patreon.com/sudokrystian"
                className="donation-link patreon"
                title={t("patreon")}
              >
                Patreon
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
