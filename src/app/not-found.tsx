import SeoFooter from "@/components/SeoFooter";
import SeoHeader from "@/components/SeoHeader";

export default function NotFound() {
  return (
    <>
      <SeoHeader />
      <main className="seo-page not-found-page">
        <section className="section">
          <div className="section-shell not-found-content">
            <p className="section-kicker">Erreur 404</p>
            <h1>Cette page est introuvable</h1>
            <p>
              Retournez à l'accueil ou découvrez les prestations et conseils de DEB BEAUTÉ SPA à Dakar.
            </p>
            <div className="not-found-actions">
              <a className="button button-gold" href="/">Retour à l'accueil</a>
              <a className="button button-outline" href="/prestations">Voir les prestations</a>
            </div>
          </div>
        </section>
      </main>
      <SeoFooter />
    </>
  );
}
