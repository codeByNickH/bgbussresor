export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

/** PLACEHOLDER – replace with real quotes from customers. */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Vi bokade en skolresa för 52 elever och allt flöt på från start till mål. Förarna var lugna, trevliga och hade koll på läget.',
    name: 'Anna Lindqvist',
    role: 'Lärare, Sturegymnasiet',
  },
  {
    quote:
      'Bussen kom i tid, det fanns plats för all utrustning och vi kunde fokusera på matchen istället för logistiken.',
    name: 'Marcus Ek',
    role: 'Lagledare, IF Solbacken',
  },
  {
    quote:
      'Vår kickoff blev årets bästa dag. BG Bussresor löste både transport och hålltider utan att vi behövde lyfta ett finger.',
    name: 'Sara Berg',
    role: 'HR-chef, Nordkap AB',
  },
];
