export type Trip = {
  /** Used by the booking form's trip selector. */
  id: string;
  title: string;
  /** Key in src/components/Icon.astro */
  icon: string;
  /** Short line shown on the trip card. */
  tagline: string;
  /** Short text for cards. */
  blurb: string;
  /** Longer text, kept for future use. */
  description: string;
  highlights: string[];
};

export const trips: Trip[] = [
  {
    id: 'skolresor',
    title: 'Skolresor',
    icon: 'school',
    tagline: 'Lärande utanför klassrummet',
    blurb:
      'Resor för förskola, grundskola och gymnasium.',
    description:
      'Vi tar klassen dit kunskapen finns – till museer, naturreservat eller historiska platser. Vi sköter transporten så ni kan fokusera på eleverna.',
    highlights: [
      'Trygga förare med vana av barn',
      'Flexibla tider – vi väntar medan ni är på plats',
    ],
  },
  {
    id: 'idrottslag',
    title: 'Idrottslag',
    icon: 'trophy',
    tagline: 'Till match, cup och läger',
    blurb: 'Plats för laget och utrustningen',
    description:
      'Vi kör laget och hejarklacken till match, cup och träningsläger',
    highlights: [
      'Stort bagageutrymme för utrustning',
      'Tidtabell anpassad efter matchtider',
      'Vi kör dit, väntar och tar er hem',
    ],
  },
  {
    id: 'foretagsresor',
    title: 'Företagsresor',
    icon: 'briefcase',
    tagline: 'Kickoff, konferens och teambuilding',
    blurb: 'Resor som får teamet att landa, umgås och tänka nytt.',
    description:
      'Samla teamet på vägen till kickoffen, konferensen eller teambuildingen. Våra bussar kan utrustas med mikrofon, så att restiden blir en del av programmet!',
    highlights: [
      'Program för hela dagen',
      'Faktura eller samlingsfaktura',
    ],
  },
  {
    id: 'foreningar',
    title: 'Föreningar',
    icon: 'users',
    tagline: 'För körer, pensionärer och studieförbund',
    blurb:
      'För alla som vill ut tillsammans – utan att någon behöver köra.',
    description:
      'Kör, pensionärsförening, studiecirkel eller byalag: vi tar er dit ni ska och hem igen. Vi hämtar vid er lokal och anpassar tempot efter gruppen, med plats för hjälpmedel och extra pauser när det behövs.',
    highlights: [
      'Hämtning samt lämning vid er lokal',
      'Anpassade rutter utefter grupp och önskemål',
    ],
  },
  {
    id: 'sallskapsresor',
    title: 'Sällskapsresor',
    icon: 'heart',
    tagline: 'Jubileum, fest eller en helg tillsammans',
    blurb: 'Fira födelsedagen, bröllopet eller bara en helg med vännerna.',
    description:
      'Ni bestämmer plats och tid – vi ser till att ta er dit. En födelsedag på landet, ett bröllop i skärgården eller en helg i en annan stad.',
    highlights: [
      'Ni bestämmer resmål och upplägg',
      'Vi sköter transporten dit och hem',
    ],
  },
];

export const tripTypes = trips.map(({ id, title }) => ({ id, title }));
