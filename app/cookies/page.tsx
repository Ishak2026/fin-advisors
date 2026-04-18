export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-[#16324f]">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-semibold tracking-tight">Politique cookies</h1>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#55718b]">
          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Utilisation des cookies</h2>
            <p className="mt-3">
              Ce site peut utiliser des cookies techniques nécessaires à son bon fonctionnement et, le cas échéant,
              des cookies de mesure d’audience ou de services tiers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Gestion des cookies</h2>
            <p className="mt-3">
              Vous pouvez configurer votre navigateur pour refuser ou supprimer les cookies. Certaines fonctionnalités
              du site peuvent alors être limitées.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Évolution</h2>
            <p className="mt-3">
              Cette politique pourra être complétée ou mise à jour lors de l’ajout d’un bandeau cookies ou d’outils
              de mesure d’audience.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}