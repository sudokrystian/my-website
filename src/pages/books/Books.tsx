import { useLanguage } from "../../shared/language/language";
import { useLayoutEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import frontcover from "../../assets/books/front_cover_min.jpg";
import bookPdf from "../../assets/books/IslandOfPeace.pdf";
import bookEpub from "../../assets/books/IslandOfPeace.epub";

import "./styles/books.scss";

export default function Books() {
  const { pl, url } = useLanguage();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="books-page orbit-page">
      <PageMeta
        title="Island of Peace"
        description={
          pl
            ? "Island of Peace, powieść fantasy Krystiana Gołucha. Pobierz bezpłatnie po angielsku w formacie PDF lub EPUB."
            : "Island of Peace — a fantasy novel by Krystian Gołuch. Free to download as PDF or EPUB."
        }
      />
      <div className="book-content">
        <header className="book-hero">
          <Link className="book-back" to={url("/projects#books")}>
            <FiArrowLeft aria-hidden="true" />{" "}
            {pl ? "Wróć do projektów" : "Back to projects"}
          </Link>
          <div className="book-heading">
            <p className="book-series">The Riftborn Saga</p>
            <h1>Island of Peace</h1>
            <p className="book-author">
              {pl ? "Autor — Krystian Gołuch" : "by Krystian Gołuch"}
            </p>
          </div>
        </header>
        <div className="book-details">
          <img
            className="book-cover"
            src={frontcover}
            alt={
              pl
                ? "Okładka powieści Island of Peace"
                : "Front cover of Island of Peace"
            }
            width="401"
            height="600"
          />
          <section className="book-synopsis">
            <h2>{pl ? "O książce" : "About the book"}</h2>
            {pl ? (
              <>
                <p>
                  Świat dzieli się na uprzywilejowany Górny Świat i surowy,
                  nieokiełznany Dolny Świat. O potędze decydują tytuły,
                  bogactwo, a przede wszystkim biegłość w magii. W samym sercu
                  tej kruchej równowagi znajdują się Sofia Elernes, młoda
                  szlachcianka dźwigająca ciężar oczekiwań i ideałów, oraz
                  Kristoffer, jej sługa. Wiąże go kontrakt, lecz kieruje nim
                  wola silniejsza niż więzy krwi czy prawo.
                </p>
                <p>
                  Intrygi szlachty, coraz groźniejsze bestie many i przebudzenie
                  sił związanych z pradawnymi szczelinami w rzeczywistości
                  splatają ich losy. Oboje muszą zmierzyć się z prawdą o sobie i
                  o tym, co właściwie znaczy władać magią. Runy i zaklęcia
                  nadają jej formę, ale prawdziwe mistrzostwo kryje się poza
                  symbolami, w więzi łączącej siłę woli, wiedzę i nieokiełznane
                  głębiny ludzkiej duszy.
                </p>
                <p>
                  Z szeptów o cudach i potworach rodzą się legendy. Z każdym
                  krokiem w nieznane coraz trudniej jednak odróżnić wybawcę od
                  niszczyciela.
                </p>
              </>
            ) : (
              <>
                <p>
                  In a world divided between the privileged Upper World and the
                  harsh, untamed Lower World, power is measured not only in
                  titles and wealth but in the mastery of magic itself. At the
                  heart of this fragile balance stand Sofia Elernes, a noble
                  girl burdened by expectations and ideals, and Kristoffer, her
                  servant—bound by contract, yet driven by a will that runs
                  deeper than blood or law.
                </p>

                <p>
                  When their fates intertwine with conspiracies among nobles,
                  the deadly rise of mana beasts, and the awakening of forces
                  tied to ancient rifts in reality, both must confront truths
                  that challenge not only who they are but what it means to
                  wield magic. For while runes and incantations offer structure,
                  true mastery lies beyond symbols—in the bond between
                  willpower, knowledge, and the untamed depths of the human
                  soul.
                </p>

                <p>
                  As whispers of miracles and monsters spread, legends are born.
                  But with each step into the unknown, the boundary between
                  savior and destroyer grows ever thinner.
                </p>
              </>
            )}
          </section>
          <div className="download-buttons">
            <a
              href={bookPdf}
              className="download-btn download-pdf"
              title={pl ? "Pobierz PDF po angielsku" : "Download PDF version"}
            >
              {pl ? "📄 Pobierz PDF (EN)" : "📄 Download PDF"}
            </a>
            <a
              href={bookEpub}
              className="download-btn download-epub"
              title={pl ? "Pobierz EPUB po angielsku" : "Download EPUB version"}
            >
              {pl ? "📖 Pobierz EPUB (EN)" : "📖 Download EPUB"}
            </a>
          </div>
        </div>
        <div className="book-ornament" aria-hidden="true">
          ✦
        </div>
        <div className="book-actions">
          <div className="book-reviews">
            <p className="reviews-title">
              {pl
                ? "Podobała Ci się książka? Zostaw recenzję!"
                : "If you liked the book, please leave a review:"}
            </p>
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
            <p className="donation-text">
              {pl
                ? "Jeśli ta historia jest warta piwa, tutaj możesz mi je postawić."
                : "If this story was worth a beer, you can buy me one here:"}
            </p>
            <div className="donation-links">
              <a
                href="http://paypal.me/krystian963dev"
                className="donation-link paypal"
                title={pl ? "Wesprzyj mnie przez PayPal" : "Support on PayPal"}
              >
                PayPal
              </a>
              <a
                href="https://www.patreon.com/sudokrystian"
                className="donation-link patreon"
                title={pl ? "Wesprzyj mnie na Patreonie" : "Support on Patreon"}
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
