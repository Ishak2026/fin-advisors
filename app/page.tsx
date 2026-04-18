export default function Page() {
  const services = [
    {
      title: 'Comptabilité',
      text: 'Tenue comptable, clôtures, bilans annuels et accompagnement clair pour piloter votre activité au quotidien.',
    },
    {
      title: 'Fiscalité',
      text: 'Déclarations fiscales, optimisation dans le respect du cadre belge et conseil adapté à votre situation.',
    },
    {
      title: 'Création d’entreprise',
      text: 'Accompagnement dès le lancement : choix de structure, obligations administratives et mise en route sereine.',
    },
    {
      title: 'TVA & obligations',
      text: 'Déclarations TVA, listings, suivi des échéances et aide pratique pour rester en ordre.',
    },
    {
      title: 'Conseil de gestion',
      text: 'Analyse, suivi, tableaux utiles et vision financière pour mieux décider.',
    },
    {
      title: 'Accompagnement digital',
      text: 'Organisation documentaire simple, échanges fluides et outils modernes pour gagner du temps.',
    },
  ];

  const offers = [
    {
      title: 'Indépendant',
      price: 'Sur devis',
      items: ['Tenue comptable', 'Déclarations TVA', 'Déclaration IPP', 'Conseil courant'],
    },
    {
      title: 'Société',
      price: 'Sur devis',
      items: ['Comptabilité complète', 'Bilan annuel', 'Déclarations ISOC', 'Accompagnement dirigeant'],
    },
    {
      title: 'Starter',
      price: 'Sur devis',
      items: ['Création d’activité', 'Choix de structure', 'Formalités de départ', 'Planification de base'],
    },
  ];

  const strengths = [
    'Approche personnalisée',
    'Vision claire de vos chiffres',
    'Accompagnement fiscal belge',
    'Relation de confiance sur le long terme',
  ];

  const trustItems = [
    {
      title: 'Cadre belge',
      text: 'Accompagnement aligné avec les obligations comptables, fiscales et administratives applicables à Bruxelles et en Belgique.',
    },
    {
      title: 'Confidentialité',
      text: 'Traitement rigoureux des informations financières et échanges professionnels dans un cadre sécurisé.',
    },
    {
      title: 'Suivi structuré',
      text: 'Une méthode claire pour mieux anticiper les échéances et garder une vue globale sur votre activité.',
    },
  ];

  const legalLinks = [
    'Mentions légales',
    'Politique de confidentialité',
    'Politique cookies',
  ];

  const sectors = [
    'Indépendants',
    'Sociétés',
    'Consultants',
    'Professions libérales',
    'E-commerce',
    'Starters',
  ];

  const steps = [
    {
      title: '1. Premier échange',
      text: 'Nous analysons votre situation, votre structure et vos besoins comptables, fiscaux et administratifs.',
    },
    {
      title: '2. Mise en place',
      text: 'Nous organisons vos documents, vos échéances et votre mode de collaboration de manière simple et claire.',
    },
    {
      title: '3. Suivi régulier',
      text: 'Vous bénéficiez d’un accompagnement structuré, d’un suivi des obligations et d’une meilleure visibilité sur vos chiffres.',
    },
  ];

  const faqs = [
    {
      q: 'Travaillez-vous avec des entrepreneurs à Bruxelles ?',
      a: 'Oui. FIN ADVISORS BV s’adresse en priorité aux entrepreneurs basés à Bruxelles, tout en accompagnant également des clients dans le reste de la Belgique.',
    },
    {
      q: 'Accompagnez-vous les créations d’entreprise ?',
      a: 'Oui. Nous accompagnons les starters dans le choix de structure, la mise en route administrative et l’organisation comptable de départ.',
    },
    {
      q: 'Puis-je changer de comptable facilement ?',
      a: 'Oui. La transition peut être organisée de manière structurée afin d’assurer la continuité des obligations et la reprise correcte de votre dossier.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#16324f]">
      <header className="sticky top-0 z-30 border-b border-[#e3ecf3] bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <div className="text-lg font-semibold tracking-tight">FIN ADVISORS BV</div>
            <div className="text-xs text-[#55718b]">Fiduciaire belge moderne • Bruxelles</div>
          </div>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#services" className="hover:opacity-70">Services</a>
            <a href="#offres" className="hover:opacity-70">Offres</a>
            <a href="#confiance" className="hover:opacity-70">Confiance</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-[#12385f] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5"
          >
            Prendre rendez-vous
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-[#d6c6b0] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#55718b] shadow-sm">
              Comptabilité • Fiscalité • Conseil
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Une fiduciaire claire, rigoureuse et proche de votre activité.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#55718b]">
              FIN ADVISORS BV accompagne indépendants, sociétés et porteurs de projets avec une approche précise, réactive et orientée résultats, avec un positionnement fort à Bruxelles et en Belgique.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-[#12385f] px-6 py-3 text-sm font-medium text-white shadow-sm">
                Demander un rendez-vous
              </a>
              <a href="#services" className="rounded-full border border-[#c9d8e5] bg-white px-6 py-3 text-sm font-medium text-[#16324f]">
                Découvrir nos services
              </a>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item} className="rounded-2xl border border-[#d9e3ec] bg-white px-4 py-4 text-sm shadow-sm">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#55718b]">
              {sectors.map((sector) => (
                <span key={sector} className="rounded-full border border-[#c9d8e5] bg-white px-4 py-2 shadow-sm">
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-24 w-24 rounded-full bg-[#d7c2a3]/60 blur-2xl" />
            <div className="absolute -right-6 bottom-10 h-28 w-28 rounded-full bg-[#9eb8c9]/60 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d9e3ec] bg-white p-6 shadow-xl">
              <div className="rounded-[1.5rem] bg-[linear-gradient(135deg,#12385f_0%,#1d4f7a_45%,#2a6a97_100%)] p-8 text-white">
                <p className="text-sm uppercase tracking-[0.2em] text-[#dbe8f4]">Votre partenaire fiduciaire</p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight">
                  Un accompagnement structuré pour sécuriser et développer votre activité.
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#edf4fa]">
                  Gestion comptable, fiscalité, obligations administratives et conseil : une approche professionnelle,
                  accessible et pensée pour les entrepreneurs à Bruxelles et partout en Belgique.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#ffffff14] p-4">
                    <div className="text-2xl font-semibold">Belgique</div>
                    <div className="text-sm text-[#dbe8f4]">Cadre fiscal et comptable local</div>
                  </div>
                  <div className="rounded-2xl bg-[#ffffff14] p-4">
                    <div className="text-2xl font-semibold">Sur mesure</div>
                    <div className="text-sm text-[#dbe8f4]">Selon votre activité et vos besoins</div>
                  </div>
                </div>
              </div>
              <div className="mt-5 rounded-[1.5rem] border border-[#d9e3ec] bg-[#f8fbfe] p-5 text-sm text-[#55718b]">
                <div className="font-medium text-[#16324f]">Structure premium prête à personnaliser</div>
                <p className="mt-2 leading-7">
                  Remplace facilement ensuite les textes, coordonnées, logo, témoignages, formulaires et liens de rendez-vous.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="apropos" className="border-y border-[#e3ecf3] bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Pourquoi nous choisir</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Un service orienté client, avec une vraie proximité.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#55718b]">
                Nous croyons qu’une fiduciaire doit être un partenaire de décision, pas seulement un prestataire administratif.
                Notre mission est de vous aider à comprendre vos chiffres, respecter vos obligations et avancer avec davantage de sérénité.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {['Disponibilité', 'Clarté', 'Rigueur', 'Vision long terme'].map((item) => (
                <div key={item} className="rounded-3xl border border-[#d9e3ec] bg-white p-6 shadow-sm">
                  <div className="text-lg font-semibold">{item}</div>
                  <p className="mt-2 text-sm leading-7 text-[#55718b]">
                    Un accompagnement humain et structuré pour suivre votre activité sans complexité inutile.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#e3ecf3] bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[1.75rem] border border-[#d9e3ec] bg-white p-8 shadow-sm">
                <div className="text-sm uppercase tracking-[0.2em] text-[#6c879e]">Bruxelles</div>
                <div className="mt-3 text-2xl font-semibold tracking-tight">Un positionnement local fort</div>
                <p className="mt-4 text-sm leading-7 text-[#55718b]">
                  Nous parlons aux entrepreneurs qui veulent un partenaire comptable réactif, clair et vraiment impliqué dans leur réalité de terrain.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-[#d9e3ec] bg-white p-8 shadow-sm">
                <div className="text-sm uppercase tracking-[0.2em] text-[#6c879e]">Réactivité</div>
                <div className="mt-3 text-2xl font-semibold tracking-tight">Des échanges simples</div>
                <p className="mt-4 text-sm leading-7 text-[#55718b]">
                  Un langage compréhensible, des demandes structurées et un accompagnement qui aide à décider plus vite et plus sereinement.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-[#d9e3ec] bg-white p-8 shadow-sm">
                <div className="text-sm uppercase tracking-[0.2em] text-[#6c879e]">Pilotage</div>
                <div className="mt-3 text-2xl font-semibold tracking-tight">Des chiffres utiles</div>
                <p className="mt-4 text-sm leading-7 text-[#55718b]">
                  Au-delà des obligations, nous voulons vous aider à mieux comprendre la santé financière de votre activité.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Nos services</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Un accompagnement adapté à vos besoins.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-[1.75rem] border border-[#d9e3ec] bg-white p-7 shadow-sm transition hover:-translate-y-1">
                <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#55718b]">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#12385f] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d7e6f3]">Notre approche</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Une fiduciaire pensée pour les entrepreneurs d’aujourd’hui.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#e3edf6]">
                Documents mieux organisés, échanges plus fluides, meilleure lecture des chiffres et accompagnement fiscal concret :
                nous mettons la structure au service de votre croissance.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {['Comptabilité claire', 'Fiscalité maîtrisée', 'Suivi régulier', 'Outils simples'].map((item) => (
                <div key={item} className="rounded-3xl border border-[#ffffff22] bg-[#ffffff0d] p-6">
                  <div className="text-lg font-semibold">{item}</div>
                  <p className="mt-2 text-sm leading-7 text-[#dbe8f4]">
                    Une base solide pour gérer votre activité avec plus de visibilité et moins de friction.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="offres" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Nos offres</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Des formules lisibles et évolutives.</h2>
            <p className="mt-4 text-base leading-8 text-[#55718b]">
              Les tarifs exacts peuvent être adaptés à votre volume, votre forme juridique et votre niveau d’accompagnement.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {offers.map((offer) => (
              <div key={offer.title} className="rounded-[1.75rem] border border-[#d9e3ec] bg-white p-8 shadow-sm">
                <div className="text-sm uppercase tracking-[0.2em] text-[#6c879e]">{offer.title}</div>
                <div className="mt-4 text-3xl font-semibold tracking-tight">{offer.price}</div>
                <ul className="mt-6 space-y-3 text-sm text-[#55718b]">
                  {offer.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#12385f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="mt-8 inline-flex rounded-full bg-[#12385f] px-5 py-3 text-sm font-medium text-white">
                  Demander une offre
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Notre méthode</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Une collaboration simple, structurée et lisible.</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {steps.map((step) => (
                <div key={step.title} className="rounded-[1.75rem] border border-[#d9e3ec] bg-[#f8fbfe] p-8 shadow-sm">
                  <div className="text-xl font-semibold tracking-tight">{step.title}</div>
                  <p className="mt-4 text-sm leading-7 text-[#55718b]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="confiance" className="border-y border-[#e3ecf3] bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Confiance & conformité</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Une présence professionnelle, claire et rassurante à Bruxelles et en Belgique.
              </h2>
              <p className="mt-4 text-base leading-8 text-[#55718b]">
                Cette section est pensée pour accueillir vos éléments de réassurance : cadre réglementaire, méthode de travail,
                qualité du suivi, appartenance professionnelle et informations légales visibles.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {trustItems.map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-[#d9e3ec] p-8 shadow-sm">
                  <div className="text-xl font-semibold tracking-tight">{item.title}</div>
                  <p className="mt-4 text-sm leading-7 text-[#55718b]">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[1.75rem] border border-dashed border-[#c9d8e5] bg-[#f8fbfe] p-6 text-sm leading-7 text-[#55718b]">
              <span className="font-semibold text-[#16324f]">Zone à compléter :</span> ajoute ici ton numéro ITAA, la dénomination exacte,
              les mentions de conformité, ou tout autre élément officiel que tu souhaites afficher sur le site.
            </div>
          </div>
        </section>

        <section className="bg-[#f8fbfe]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Questions fréquentes</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Les réponses aux questions que se posent souvent les entrepreneurs.</h2>
            </div>
            <div className="mt-12 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-[1.5rem] border border-[#d9e3ec] bg-white p-6 shadow-sm">
                  <div className="text-lg font-semibold tracking-tight">{faq.q}</div>
                  <p className="mt-3 text-sm leading-7 text-[#55718b]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6c879e]">Page contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Parlons de votre activité.</h2>
            <p className="mt-4 text-base leading-8 text-[#55718b]">
              Une première prise de contact simple pour comprendre vos besoins en comptabilité, fiscalité ou accompagnement de gestion.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[2rem] bg-[#12385f] p-10 text-white shadow-xl">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d7e6f3]">Coordonnées</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight">FIN ADVISORS BV</h3>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#e3edf6]">
                Nous accompagnons les entrepreneurs de Bruxelles et de toute la Belgique qui veulent une comptabilité claire, une fiscalité suivie et un partenaire fiable.
              </p>
              <div className="mt-8 space-y-4 text-sm text-[#edf4fa]">
                <div><span className="font-semibold text-white">Société :</span> FIN ADVISORS BV</div>
                <div><span className="font-semibold text-white">Adresse :</span> Boulevard Emile Bockstael 25, 1020 Bruxelles</div>
                <div><span className="font-semibold text-white">TVA :</span> BE 1023.830.149</div>
                <div><span className="font-semibold text-white">Email :</span> info@finadvisors.be</div>
                <div><span className="font-semibold text-white">Téléphone :</span> 0491 75 22 39</div>
              </div>
              <div className="mt-8 rounded-3xl border border-[#ffffff22] bg-[#ffffff0d] p-5 text-sm text-[#e3edf6]">
                Tu peux aussi ajouter ici un lien Calendly, un bouton WhatsApp, une carte Google Maps ou un second point de contact selon ton organisation.
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#d9e3ec] bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold tracking-tight">Demander un premier échange</h3>
              <div className="mt-6 grid gap-4">
                <input className="rounded-2xl border border-[#c9d8e5] px-4 py-3 outline-none" placeholder="Nom" />
                <input className="rounded-2xl border border-[#c9d8e5] px-4 py-3 outline-none" placeholder="Email" />
                <input className="rounded-2xl border border-[#c9d8e5] px-4 py-3 outline-none" placeholder="Téléphone" />
                <input className="rounded-2xl border border-[#c9d8e5] px-4 py-3 outline-none" placeholder="Nom de société" />
                <textarea className="min-h-[140px] rounded-2xl border border-[#c9d8e5] px-4 py-3 outline-none" placeholder="Expliquez brièvement votre besoin" />
                <label className="flex items-start gap-3 rounded-2xl bg-[#f8fbfe] p-4 text-sm text-[#55718b]">
                  <input type="checkbox" className="mt-1" />
                  <span>J’accepte que mes données soient utilisées pour me recontacter dans le cadre de ma demande.</span>
                </label>
                <button className="rounded-full bg-[#12385f] px-6 py-3 text-sm font-medium text-white">Envoyer la demande</button>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#6c879e]">
                Cette version est prête à être reliée à un formulaire réel, à votre agenda en ligne ou à votre système d’email.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e3ecf3] bg-[#f8fbfe]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-[#5f7890] lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="font-semibold text-[#16324f]">FIN ADVISORS BV</div>
            <div>Comptabilité, fiscalité et conseil pour entrepreneurs à Bruxelles et en Belgique.</div>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#apropos">À propos</a>
            <a href="#services">Services</a>
            <a href="#offres">Offres</a>
            <a href="#confiance">Confiance</a>
            <a href="#contact">Contact</a>
          </div>
         <div className="flex flex-wrap gap-4 text-xs text-[#55718b]">
  <a href="/mentions-legales">Mentions légales</a>
  <a href="/confidentialite">Politique de confidentialité</a>
  <a href="/cookies">Politique cookies</a>
</div>
        </div>
      </footer>
    </div>
  );
}