// Alle Texte der Website, getrennt nach Sprache.
// Werte mit HTML werden in den Vorlagen mit |safe ausgegeben.
export default {
  de: {
    langName: 'Deutsch',
    skip: 'Zum Inhalt',
    menu: 'Menü',
    mainNav: 'Hauptmenü',
    switchLang: 'English',
    demoBar: 'Musterseite: kein echtes Unternehmen und kein Angebot. Alle Namen und Daten sind erfunden.',
    demoLinks: { designs: 'Designvarianten', admin: 'Verwaltung testen', v1: 'Version 1 (Archiv)' },
    nav: { home: 'Start', services: 'Leistungen', projects: 'Projekte', process: 'Ablauf', about: 'Über mich', contact: 'Kontakt' },
    footer: {
      tagline: 'Sanierung, Neubau und Landschaftsgestaltung für private Bauherren in Wismar und Umgebung.',
      pages: 'Seiten', legal: 'Rechtliches', imprint: 'Impressum', privacy: 'Datenschutz', credits: 'Bildnachweise',
      designs: 'Designvarianten', admin: 'Verwaltung (Demo)'
    },
    cats: { neubau: 'Neubau', sanierung: 'Sanierung', landschaft: 'Landschaftsgestaltung' },
    photo: 'Foto',
    cta: { title: 'Lassen Sie uns sprechen', text: 'Erzählen Sie mir von Ihrem Vorhaben. Das erste Gespräch ist unverbindlich.', button: 'Kontakt aufnehmen' },
    map: {
      title: 'Karte von Google Maps',
      text: 'Beim Laden der Karte werden Daten an Google übertragen. Mehr dazu in der Datenschutzerklärung.',
      load: 'Karte laden', open: 'In Google Maps öffnen', reviews: 'Bewertungen auf Google ansehen'
    },

    home: {
      title: 'Bauplanung in Wismar · Sanierung, Neubau, Garten',
      description: 'Bauplanung für Sanierungen, Neubauten und Gärten für private Bauherren in Wismar, auf Poel und in Nordwestmecklenburg. Persönlich, verständlich, aus einer Hand.',
      eyebrow: 'Bauplanung in Wismar',
      h1: 'Häuser und Gärten, die zu Ihnen passen.',
      lead: 'Ich plane Sanierungen, Neubauten und Gärten für Privatleute in Wismar und Umgebung. Vom ersten Gespräch bis zum Einzug haben Sie eine feste Ansprechpartnerin.',
      ctaPrimary: 'Erstgespräch vereinbaren', ctaSecondary: 'Projekte ansehen',
      servicesEyebrow: 'Leistungen', servicesTitle: 'Drei Schwerpunkte, ein Ansprechpartner', servicesAll: 'Alle Leistungen',
      projectsEyebrow: 'Ausgewählte Projekte', projectsTitle: 'Aus Wismar und der Region', projectsAll: 'Alle Projekte',
      aboutEyebrow: 'Über mich', aboutTitle: 'Planung mit Gespür für den Ort',
      aboutText: 'Ich plane seit vielen Jahren Häuser und Gärten in Nordwestmecklenburg. Mir ist wichtig, dass Sie jeden Schritt verstehen und dass das Ergebnis zu Ihnen und zur Umgebung passt.',
      aboutMore: 'Mehr über mich',
      areaEyebrow: 'Einzugsgebiet', areaTitle: 'In Wismar und Umgebung unterwegs',
      areaText: 'Ich betreue Projekte in diesen Orten und gern auch darüber hinaus:',
      ctaTitle: 'Sie haben ein Vorhaben?', ctaText: 'Das erste Gespräch ist unverbindlich.'
    },
    services: [
      { id: 'sanierung', icon: 'house', title: 'Sanierung & Umbau',
        short: 'Altbau, Giebelhaus, Reetdachhaus: Ich mache Bestandsgebäude energetisch fit und erhalte dabei, was sie besonders macht.',
        h2: 'Alte Häuser fit für die Zukunft machen',
        lead: 'Viele Häuser in Wismar und auf dem Land haben Geschichte. Ich plane Sanierungen, die Charakter erhalten und den Energieverbrauch senken.',
        items: ['Bestandsaufnahme und Bauzustandsanalyse', 'Energetische Sanierung, Dämmung, Heizung', 'Umbau, Ausbau von Dachgeschossen', 'Abstimmung mit der Denkmalpflege', 'Hilfe bei Förderanträgen (z. B. KfW, BAFA)'],
        image: 'fotos/wismar-giebel-alt.jpg' },
      { id: 'neubau', icon: 'build', title: 'Neubau',
        short: 'Ihr eigenes Haus, geplant nach Ihren Wünschen und Ihrem Budget: vom Entwurf bis zur Ausführungsplanung.',
        h2: 'Ihr Haus, von der ersten Skizze an',
        lead: 'Gemeinsam entwickeln wir ein Haus, das zu Ihrem Alltag, Ihrem Grundstück und Ihrem Budget passt.',
        items: ['Grundstücksberatung vor dem Kauf', 'Entwurf und Kostenschätzung', 'Genehmigungsplanung mit Partnerbüros', 'Ausführungsplanung und Ausschreibung', 'Begleitung auf der Baustelle'],
        image: 'fotos/holzhaus-rot.jpg' },
      { id: 'landschaft', icon: 'leaf', title: 'Landschaftsgestaltung',
        short: 'Gärten, Terrassen und Wege, die zum Haus passen, mit heimischen Pflanzen und wenig Pflegeaufwand.',
        h2: 'Garten und Haus als Einheit',
        lead: 'Ein gut geplanter Garten verlängert den Wohnraum nach draußen. Ich plane Außenanlagen, die zum Haus und zur Küstenlandschaft passen.',
        items: ['Gartenplanung und Bepflanzungskonzepte', 'Terrassen, Wege, Einfahrten', 'Windschutz und Hecken für Küstenlagen', 'Regenwassernutzung, Teiche', 'Pflegeleichte, heimische Pflanzen'],
        image: 'fotos/garten-wege.jpg' }
    ],
    servicesPage: {
      title: 'Leistungen: Sanierung, Neubau, Gartengestaltung in Wismar',
      description: 'Sanierung von Altbauten, Planung von Neubauten und Landschafts- und Gartengestaltung für private Bauherren in Wismar und Nordwestmecklenburg.',
      eyebrow: 'Leistungen', h1: 'Was ich für Sie plane',
      lead: 'Sanierung, Neubau und Garten aus einer Hand. Sie bekommen eine Planung, die Haus und Grundstück zusammen denkt.'
    },
    projectsPage: {
      title: 'Projekte: Sanierung, Neubau, Gärten in Wismar',
      description: 'Beispielprojekte: sanierte Altbauten, neue Einfamilienhäuser und Gärten in Wismar, auf Poel und im Klützer Winkel.',
      eyebrow: 'Projekte', h1: 'Projekte aus der Region',
      lead: 'Eine Auswahl aus Sanierung, Neubau und Gartengestaltung. Die Fotos sind derzeit Beispielbilder (siehe <a href="/bildnachweise/">Bildnachweise</a>).',
      all: 'Alle', filterLabel: 'Projekte filtern',
      location: 'Ort', year: 'Jahr', type: 'Bereich', creditsTitle: 'Bildnachweise', enlarge: 'Bild vergrößern', close: 'Schließen',
      prev: 'Vorheriges Projekt', next: 'Nächstes Projekt', back: 'Alle Projekte', demoUpload: 'Demo-Upload',
      previewTitle: 'Projektvorschau', previewNone: 'Dieses Projekt gibt es nur im Testmodus der Verwaltung und nicht in diesem Browser.'
    },
    process: {
      title: 'Ablauf und häufige Fragen · Bauplanung Wismar',
      description: 'Vom Erstgespräch bis zur Bauphase: So läuft eine Planung ab. Mit Antworten auf häufige Fragen zu Kosten, Dauer und Förderung.',
      eyebrow: 'Ablauf', h1: 'So arbeiten wir zusammen',
      lead: 'Bauen ist für die meisten Menschen ein großes Vorhaben. Damit Sie immer wissen, woran Sie sind, läuft jedes Projekt in klaren Schritten.',
      steps: [
        ['Erstgespräch', 'Wir lernen uns kennen, Sie erzählen von Ihrem Vorhaben. Kostenlos und unverbindlich, gern vor Ort.'],
        ['Bestandsaufnahme', 'Ich sehe mir Haus oder Grundstück genau an, prüfe Bebauungsplan und Vorschriften.'],
        ['Entwurf und Kosten', 'Sie bekommen einen Entwurf mit Kostenschätzung. Wir überarbeiten ihn, bis er passt.'],
        ['Genehmigung', 'Ich bereite die Unterlagen für den Bauantrag vor und stimme sie mit den Behörden ab.'],
        ['Ausführungsplanung', 'Detaillierte Pläne und Angebote der Handwerksbetriebe, die ich für Sie vergleiche.'],
        ['Bauphase', 'Ich begleite die Baustelle, prüfe die Qualität und halte Sie auf dem Laufenden.']
      ],
      faqTitle: 'Häufige Fragen',
      faq: [
        ['Was kostet die Planung?', 'Das hängt von Größe und Umfang des Projekts ab. Nach dem Erstgespräch bekommen Sie ein schriftliches Angebot.'],
        ['Wie lange dauert es bis zum Baubeginn?', 'Bei einem Einfamilienhaus rechnen Sie mit etwa sechs bis zwölf Monaten für Planung und Genehmigung.'],
        ['Planen Sie auch nur den Garten?', 'Ja. Gartengestaltung können Sie auch einzeln beauftragen, auch für bestehende Häuser.'],
        ['Helfen Sie bei Fördermitteln?', 'Ja. Für Sanierungen gibt es oft Zuschüsse oder günstige Kredite. Ich zeige Ihnen, was in Frage kommt.'],
        ['In welchen Orten sind Sie tätig?', 'Vor allem in Wismar, auf der Insel Poel, im Klützer Winkel und in ganz Nordwestmecklenburg.']
      ]
    },
    about: {
      title: 'Über mich · Bauplanung in Wismar',
      description: 'Bauplanung für Sanierungen, Neubauten und Gärten in Wismar und Nordwestmecklenburg. Persönlich, regional und nachhaltig.',
      eyebrow: 'Über mich',
      lead: 'Bauplanung für Menschen, die in Wismar und Umgebung ein Zuhause schaffen wollen.',
      text: [
        'Ich bin in Mecklenburg aufgewachsen und kenne die Häuser, das Wetter und die Landschaft hier. Diese Erfahrung fließt in jede Planung ein: Ein Haus an der Ostsee braucht andere Lösungen als eines in der Stadt.',
        'Besonders am Herzen liegen mir alte Gebäude. Sie zu erhalten ist oft nachhaltiger als neu zu bauen. Und weil ein Haus erst mit seinem Garten vollständig ist, plane ich beides zusammen.'
      ],
      note: '(Mustertext. Werdegang, Ausbildung und Fotos folgen.)',
      portraitAlt: 'Platzhalter: Porträt folgt',
      valuesTitle: 'Was mir wichtig ist',
      values: [['Verständlich', 'Ich erkläre Pläne und Kosten so, dass Sie gut entscheiden können.'], ['Regional', 'Ich arbeite mit Handwerksbetrieben aus der Region und kenne die Behörden vor Ort.'], ['Nachhaltig', 'Natürliche Baustoffe, sparsamer Energieverbrauch, Gärten mit heimischen Pflanzen.']]
    },
    contact: {
      title: 'Kontakt · Bauplanung Wismar',
      description: 'Kontakt für Ihr Bau- oder Gartenprojekt in Wismar: Telefon, E-Mail, Anfahrt und Kontaktformular.',
      eyebrow: 'Kontakt', h1: 'Erzählen Sie mir von Ihrem Vorhaben',
      lead: 'Ich melde mich in der Regel innerhalb von zwei Werktagen.',
      phone: 'Telefon', email: 'E-Mail', address: 'Adresse',
      f: {
        name: 'Name', email: 'E-Mail', phone: 'Telefon', place: 'Ort des Vorhabens', placePh: 'z. B. Wismar',
        topic: 'Worum geht es?', topics: ['Sanierung', 'Neubau', 'Garten', 'Sonstiges'],
        message: 'Nachricht', messagePh: 'Was haben Sie vor? Gibt es schon ein Grundstück oder Haus?',
        consent: 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden. Details in der <a href="/datenschutz/">Datenschutzerklärung</a>.',
        required: 'Pflichtfeld', send: 'Anfrage senden', mail: 'Lieber mit E-Mail-Programm',
        ok: 'Danke! Ihre Nachricht wurde gesendet. Ich melde mich in Kürze.',
        fail: 'Das hat leider nicht geklappt. Bitte schreiben Sie direkt per E-Mail.',
        demo: 'Musterseite: Die Anfrage wurde nicht verschickt, sondern nur in diesem Browser gespeichert. Ansehen unter „Verwaltung → Anfragen“.',
        invalid: 'Bitte füllen Sie die markierten Felder aus.',
        subject: 'Anfrage'
      }
    },
    credits: {
      title: 'Bildnachweise', description: 'Bildnachweise und Lizenzen der Fotos auf dieser Website.',
      eyebrow: 'Rechtliches', h1: 'Bildnachweise',
      lead: 'Die Fotos auf dieser Musterseite sind Beispielbilder von Wikimedia Commons. Sie zeigen keine Projekte der genannten Person. Sie stehen unter den genannten Creative-Commons-Lizenzen und wurden für die Website verkleinert, zugeschnitten und ohne Metadaten neu gespeichert. Die bearbeiteten Fassungen stehen unter derselben Lizenz wie das jeweilige Original.',
      cols: ['Bild', 'Motiv', 'Urheber', 'Lizenz', 'Quelle'],
      own: 'Grafiken ohne Nachweis (z. B. Porträt-Platzhalter, Symbole) sind eigene Arbeiten.'
    },
    designsPage: {
      title: 'Designvarianten', eyebrow: 'Vorschau', h1: 'Designvarianten',
      lead: 'Dieselben Inhalte in sieben Gestaltungen, angelehnt an die aktuelle Kulturszene: Kunsthallen, Projekträume, Feuilleton, Festivalplakate und Ausstellungspavillons. Die Varianten unterscheiden sich in Farben, Schriften und darin, wie Startbild und Projekte angeordnet sind.',
      note: 'Alle Fotos sind frei lizenzierte Beispielbilder von Wikimedia Commons. Urheber und Lizenz stehen an jedem Bild und gesammelt unter <a href="/bildnachweise/">Bildnachweise</a>. Ihre Auswahl gilt nur in diesem Browser. Für alle Besucher legt <code>src/_data/site.json</code> das Design fest.',
      view: 'Ganze Seite ansehen', choose: 'Dieses Design wählen', chosen: 'Ausgewählt', creditsLink: 'Bildnachweise und Lizenzen'
    },
    notFound: { title: 'Seite nicht gefunden', text: 'Diese Seite gibt es nicht (mehr).', back: 'Zur Startseite' }
  },

  en: {
    langName: 'English',
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main menu',
    switchLang: 'Deutsch',
    demoBar: 'Sample website: not a real business and no offer. All names and details are fictitious.',
    demoLinks: { designs: 'Design options', admin: 'Try the admin area', v1: 'Version 1 (archive)' },
    nav: { home: 'Home', services: 'Services', projects: 'Projects', process: 'Process', about: 'About', contact: 'Contact' },
    footer: {
      tagline: 'Renovation, new builds and landscape design for private clients in and around Wismar.',
      pages: 'Pages', legal: 'Legal', imprint: 'Legal notice', privacy: 'Privacy', credits: 'Image credits',
      designs: 'Design options', admin: 'Admin (demo)'
    },
    cats: { neubau: 'New build', sanierung: 'Renovation', landschaft: 'Landscape design' },
    photo: 'Photo',
    cta: { title: 'Let’s talk', text: 'Tell me about your plans. The first meeting is free of obligation.', button: 'Get in touch' },
    map: {
      title: 'Google Maps',
      text: 'Loading the map sends data to Google. See the privacy policy for details.',
      load: 'Load map', open: 'Open in Google Maps', reviews: 'See reviews on Google'
    },

    home: {
      title: 'Building design in Wismar · Renovation, new builds, gardens',
      description: 'Building design for renovations, new builds and gardens for private clients in Wismar, on Poel and across north-west Mecklenburg.',
      eyebrow: 'Building design in Wismar',
      h1: 'Homes and gardens that suit you.',
      lead: 'I design renovations, new builds and gardens for private clients in and around Wismar. From the first meeting to moving in, you have one person to talk to.',
      ctaPrimary: 'Book a first meeting', ctaSecondary: 'See projects',
      servicesEyebrow: 'Services', servicesTitle: 'Three specialities, one contact', servicesAll: 'All services',
      projectsEyebrow: 'Selected projects', projectsTitle: 'From Wismar and the region', projectsAll: 'All projects',
      aboutEyebrow: 'About me', aboutTitle: 'Design with a feel for the place',
      aboutText: 'I have been designing homes and gardens in north-west Mecklenburg for many years. It matters to me that you understand every step and that the result suits you and its surroundings.',
      aboutMore: 'More about me',
      areaEyebrow: 'Area', areaTitle: 'Working in and around Wismar',
      areaText: 'I work on projects in these places, and gladly beyond:',
      ctaTitle: 'Planning a project?', ctaText: 'The first meeting is free of obligation.'
    },
    services: [
      { id: 'sanierung', icon: 'house', title: 'Renovation & conversion',
        short: 'Old buildings, gabled houses, thatched cottages: I make existing buildings energy-efficient while keeping what makes them special.',
        h2: 'Making old houses fit for the future',
        lead: 'Many houses in Wismar and the countryside have a history. I design renovations that keep their character and cut energy use.',
        items: ['Survey and condition assessment', 'Energy upgrades, insulation, heating', 'Conversions and attic extensions', 'Coordination with the heritage office', 'Help with grant applications (e.g. KfW, BAFA)'],
        image: 'fotos/wismar-giebel-alt.jpg' },
      { id: 'neubau', icon: 'build', title: 'New builds',
        short: 'Your own house, designed around your wishes and budget: from the first sketch to construction drawings.',
        h2: 'Your house, from the first sketch',
        lead: 'Together we develop a house that fits your daily life, your plot and your budget.',
        items: ['Advice on plots before you buy', 'Design and cost estimate', 'Planning-permission drawings with partner offices', 'Construction drawings and tendering', 'Support on site'],
        image: 'fotos/holzhaus-rot.jpg' },
      { id: 'landschaft', icon: 'leaf', title: 'Landscape design',
        short: 'Gardens, terraces and paths that match the house, with native plants and little upkeep.',
        h2: 'Garden and house as one',
        lead: 'A well-designed garden extends your living space outdoors. I design outdoor spaces that suit the house and the coastal landscape.',
        items: ['Garden plans and planting schemes', 'Terraces, paths, driveways', 'Wind protection and hedges for coastal sites', 'Rainwater use, ponds', 'Low-maintenance, native plants'],
        image: 'fotos/garten-wege.jpg' }
    ],
    servicesPage: {
      title: 'Services: renovation, new builds, garden design in Wismar',
      description: 'Renovation of old buildings, design of new builds and landscape and garden design for private clients in Wismar and north-west Mecklenburg.',
      eyebrow: 'Services', h1: 'What I design for you',
      lead: 'Renovation, new builds and gardens from a single source. You get a design that treats house and plot as one.'
    },
    projectsPage: {
      title: 'Projects: renovation, new builds, gardens in Wismar',
      description: 'Sample projects: renovated old buildings, new family homes and gardens in Wismar, on Poel and in the Klützer Winkel.',
      eyebrow: 'Projects', h1: 'Projects from the region',
      lead: 'A selection of renovations, new builds and gardens. The photos are currently examples (see <a href="/en/image-credits/">image credits</a>).',
      all: 'All', filterLabel: 'Filter projects',
      location: 'Location', year: 'Year', type: 'Type', creditsTitle: 'Image credits', enlarge: 'Enlarge image', close: 'Close',
      prev: 'Previous project', next: 'Next project', back: 'All projects', demoUpload: 'Demo upload',
      previewTitle: 'Project preview', previewNone: 'This project only exists in the admin test mode and not in this browser.'
    },
    process: {
      title: 'Process and FAQ · Building design Wismar',
      description: 'From the first meeting to construction: how a design project works, with answers to frequent questions on costs, timing and grants.',
      eyebrow: 'Process', h1: 'How we work together',
      lead: 'For most people building is a big undertaking. So you always know where you stand, every project follows clear steps.',
      steps: [
        ['First meeting', 'We get to know each other and you tell me about your plans. Free of charge, ideally on site.'],
        ['Survey', 'I take a close look at the house or plot and check zoning and regulations.'],
        ['Design and costs', 'You receive a design with a cost estimate. We refine it until it fits.'],
        ['Permission', 'I prepare the documents for the planning application and coordinate with the authorities.'],
        ['Construction drawings', 'Detailed drawings and quotes from contractors, which I compare for you.'],
        ['Construction', 'I oversee the site, check quality and keep you informed.']
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        ['What does the design cost?', 'It depends on the size and scope of the project. After the first meeting you receive a written quote.'],
        ['How long until construction starts?', 'For a family home, expect roughly six to twelve months for design and permission.'],
        ['Do you design just the garden too?', 'Yes. Garden design can be booked on its own, including for existing houses.'],
        ['Do you help with grants?', 'Yes. Renovations often qualify for grants or low-interest loans. I show you what applies.'],
        ['Where do you work?', 'Mainly in Wismar, on Poel Island, in the Klützer Winkel and across north-west Mecklenburg.']
      ]
    },
    about: {
      title: 'About me · Building design in Wismar',
      description: 'Building design for renovations, new builds and gardens in Wismar and north-west Mecklenburg. Personal, local and sustainable.',
      eyebrow: 'About me',
      lead: 'Building design for people who want to create a home in and around Wismar.',
      text: [
        'I grew up in Mecklenburg and know the houses, the weather and the landscape here. That experience goes into every design: a house on the Baltic coast needs different solutions from one in town.',
        'Old buildings are especially close to my heart. Preserving them is often more sustainable than building new. And because a house is only complete with its garden, I design both together.'
      ],
      note: '(Sample text. Background, training and photos to follow.)',
      portraitAlt: 'Placeholder: portrait to follow',
      valuesTitle: 'What matters to me',
      values: [['Clear', 'I explain plans and costs so you can make good decisions.'], ['Local', 'I work with local contractors and know the local authorities.'], ['Sustainable', 'Natural materials, low energy use, gardens with native plants.']]
    },
    contact: {
      title: 'Contact · Building design Wismar',
      description: 'Contact for your building or garden project in Wismar: phone, email, directions and contact form.',
      eyebrow: 'Contact', h1: 'Tell me about your plans',
      lead: 'I usually reply within two working days.',
      phone: 'Phone', email: 'Email', address: 'Address',
      f: {
        name: 'Name', email: 'Email', phone: 'Phone', place: 'Project location', placePh: 'e.g. Wismar',
        topic: 'What is it about?', topics: ['Renovation', 'New build', 'Garden', 'Other'],
        message: 'Message', messagePh: 'What are you planning? Do you already have a plot or house?',
        consent: 'I agree that my details are stored to handle my enquiry. See the <a href="/en/privacy/">privacy policy</a>.',
        required: 'Required', send: 'Send enquiry', mail: 'Use my email app instead',
        ok: 'Thank you! Your message has been sent. I will get back to you shortly.',
        fail: 'Sorry, that did not work. Please write directly by email.',
        demo: 'Sample website: the enquiry was not sent but only stored in this browser. See “Admin → Requests”.',
        invalid: 'Please fill in the highlighted fields.',
        subject: 'Enquiry'
      }
    },
    credits: {
      title: 'Image credits', description: 'Image credits and licences for the photos on this website.',
      eyebrow: 'Legal', h1: 'Image credits',
      lead: 'The photos on this sample website are examples from Wikimedia Commons. They do not show projects by the person named. They are licensed under the Creative Commons licences listed and were resized, cropped and re-saved without metadata for the website. The edited versions are licensed under the same licence as the respective original.',
      cols: ['Image', 'Subject', 'Author', 'Licence', 'Source'],
      own: 'Graphics without credit (e.g. the portrait placeholder, icons) are our own work.'
    },
    designsPage: {
      title: 'Design options', eyebrow: 'Preview', h1: 'Design options',
      lead: 'The same content in seven designs inspired by today’s cultural scene: art halls, project spaces, arts journalism, festival posters and exhibition pavilions. They differ in colours, fonts and how the opening image and projects are arranged.',
      note: 'All photos are freely licensed examples from Wikimedia Commons. Author and licence are shown on every image and collected under <a href="/en/image-credits/">image credits</a>. Your choice applies only in this browser. For all visitors the design is set in <code>src/_data/site.json</code>.',
      view: 'View full site', choose: 'Choose this design', chosen: 'Selected', creditsLink: 'Photo credits and licences'
    },
    notFound: { title: 'Page not found', text: 'This page does not exist (any more).', back: 'Back to home' }
  }
};
