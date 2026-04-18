export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-[#16324f]">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-semibold tracking-tight">Politique de confidentialité</h1>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#55718b]">
          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Collecte des données</h2>
            <p className="mt-3">
              Lorsque vous utilisez notre formulaire de contact, nous pouvons collecter les données que vous nous transmettez
              volontairement, comme votre nom, votre adresse email, votre numéro de téléphone et le contenu de votre message.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Utilisation des données</h2>
            <p className="mt-3">
              Ces données sont utilisées uniquement pour répondre à votre demande, vous recontacter et assurer le suivi de nos échanges
              professionnels.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Conservation</h2>
            <p className="mt-3">
              Les données sont conservées pendant la durée nécessaire au traitement de votre demande et au respect des obligations
              légales applicables.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#16324f]">Vos droits</h2>
            <p className="mt-3">
              Vous pouvez demander l’accès, la rectification ou la suppression de vos données en nous contactant à l’adresse :
              info@finadvisors.be
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}