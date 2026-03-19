// Endings definition — all 13 endings with their metadata.
// Trigger logic lives in MainScene; this is just data.

export const ENDINGS = {
  piromane: {
    id: 'piromane',
    name: 'Il Piromane',
    badge: 'Fuochista',
    badgeColor: 'red',
    text: "Il campo è in cenere. Mi sa che hai sopravvalutato un po' troppo l'undicesima legge scout: lo scout è PIROMANE",
  },
  musicista: {
    id: 'musicista',
    name: 'Il Musicista Notturno',
    badge: 'Musica',
    badgeColor: 'green',
    text: 'Altro che T.A.P.S.',
  },
  chef: {
    id: 'chef',
    name: 'Lo Chef di mezzanotte',
    badge: 'Cuoco',
    badgeColor: 'green',
    text: 'La fame è il miglior condimento',
  },
  pioggia: {
    id: 'pioggia',
    name: 'Veglia alle stelle',
    badge: 'Meteo',
    badgeColor: 'green',
    text: 'Umidità 100%',
  },
  istruzioni: {
    id: 'istruzioni',
    name: 'Seguire le istruzioni',
    badge: 'Interprete',
    badgeColor: 'green',
    text: 'Incredibile! Non pensavo che gli esplo seguissero le istruzioni del capo reparto!',
  },
  sartoria: {
    id: 'sartoria',
    name: 'Sartoria autistica',
    badge: 'Sartoria',
    badgeColor: 'green',
    text: 'Il capo reparto è orgoglioso del tuo autismo',
  },
  hacker: {
    id: 'hacker',
    name: 'Mr Robot',
    badge: 'Informatica',
    badgeColor: 'blue',
    text: 'I Servizi Informatici sono fieri di te',
  },
  starlink: {
    id: 'starlink',
    name: 'Starlink',
    badge: 'Astronomia',
    badgeColor: 'yellow',
    text: '', // TBD
  },
  spegnifuoco: {
    id: 'spegnifuoco',
    name: 'Better safe than sorry',
    badge: 'Impatto ambientale',
    badgeColor: 'green',
    text: '', // TBD — something about fire pollution
  },
  morse: {
    id: 'morse',
    name: 'Io so a memoria il morse',
    badge: 'Comunicazione',
    badgeColor: 'red',
    text: 'Ok che ti mancava casa, ma questo forse è un po\' troppo',
  },
  dora: {
    id: 'dora',
    name: "Dora l'esploratrice",
    badge: 'Esplorazione',
    badgeColor: 'green',
    text: 'Zainetto! Zainetto!',
  },
  sleepy: {
    id: 'sleepy',
    name: 'Sleepy Joe',
    badge: 'Benessere',
    badgeColor: 'green',
    text: '', // TBD
  },
  specialista: {
    id: 'specialista',
    name: 'Specialista',
    badge: 'Specialista',
    badgeColor: 'gold',
    text: '', // TBD — thank you / end of game
  },
};

// All endings except specialista — used to check if all 12 are unlocked
export const REGULAR_ENDINGS = Object.keys(ENDINGS).filter(k => k !== 'specialista');
