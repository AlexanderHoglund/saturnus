// All text på sajten, på svenska och engelska. Lägg till en nyckel i `sv`
// så kräver TypeScript att den också finns i `en`.
// (Arkivets innehåll ligger i Supabase; engelskan där står i kolumnerna som slutar på _en.)

import type { Locale } from "./i18n";

const sv = {
  meta: {
    title: "Saturnushuset",
    titleFull: "Saturnushuset — en plats för kultur i Malmö",
    description:
      "Saturnushuset i Malmö får nytt liv som en plats för kultur. I hörnet Lantmannagatan–Ystadsgatan väcker PLX Kulturförening huset till liv igen — med konst, musik, mat, design, scenkonst, dans och kultur i alla former, öppet för alla.",
    tagline: "Saturnushuset – en plats för kultur",
    ogLocale: "sv_SE",
    imageAlt: "Saturnushuset, ritad i vit kontur mot en stjärnhimmel.",
  },
  nav: {
    label: "Huvudmeny",
    archive: "Arkiv",
    friends: "Saturnusvänner",
    friendsNote: "Engagera dig",
    language: "Språk",
    home: "Saturnushuset, startsida",
  },
  info: {
    button: "Information",
    heading: "Saturnushuset i Malmö får nytt liv som en plats för kultur",
    paragraphs: [
      "I hörnet Lantmannagatan–Ystadsgatan ligger Saturnushuset, ett hus som nu stått tomt i 26 år. Här tillverkades en gång essenser, och många malmöbor minns fortfarande platsen med värme, som en levande del av staden.",
      "Nu väcker vi huset till liv igen.",
      "Den 2 juli 2026 tecknade MKB Fastighets AB avtal om att överlåta fastigheten. Huset ska nu förvaltas för att ge Malmö en ny plats för kultur, som rymmer ett kalejdoskop av uttryck och upplevelser, öppen för alla.",
      "Vi som kommer att förvalta Saturnushuset, tillsammans med Malmös invånare, gör det med kärlek till konst, musik, mat, design, scenkonst, dans och kultur i alla former. Bakom oss har vi bland annat tjugo år i Kulturföreningen PLX, verksam i Malmö, Stockholm och Blekinge.",
      "Just nu färdigställs överlåtelsen. Arbetet beräknas pågå till våren 2027, och först därefter ges tillträde. Huset behöver renoveras varsamt, ett arbete som kommer att pågå under lång tid och fortsätter även efter att dörrarna öppnat.",
    ],
    contact: "Hör av er. Vi svarar så gott vi kan.",
  },
  images: {
    previous: "Föregående bild",
    next: "Nästa bild",
    close: "Stäng",
    show: "Visa bild {n} av {count}",
    position: "Bild {n} av {count}",
    alt: "{title}, bild {n}",
  },
  archive: {
    title: "Arkiv",
    heading: "ARKIV",
    description: "Tidigare event och projekt från Saturnushuset och PLX Kulturförening.",
    lead: "Tidigare event och projekt.",
    empty: "Här finns inget ännu.",
    back: "← Arkiv",
    program: "Program",
    photos: "Bilder",
    kind: { event: "Event", projekt: "Projekt" },
  },
  building: {
    title: "Byggnaden",
    description:
      "Saturnushuset i hörnet Lantmannagatan–Ystadsgatan i Malmö — det gamla funkishuset som PLX Kulturförening väcker till liv som en plats för kultur.",
  },
  friends: {
    title: "Saturnusvänner",
    heading: "SATURNUSVÄNNER",
    description:
      "Bli en del av Saturnusvänner — vänorganisationen för dig som vill engagera dig i Saturnushuset som volontär.",
    lead: "Saturnusvänner är vänorganisationen för dig som vill engagera dig i Saturnushuset som volontär.",
    body: "Det här är själva starten. Hur Saturnusvänner kommer att utvecklas vet vi inte ännu, men det börjar här. Anmäl dig, så hör vi av oss.",
    form: {
      name: "Namn",
      email: "E-post",
      phone: "Telefon",
      phoneCode: "Landskod",
      message: "Vad vill du hjälpa till med?",
      optional: "valfritt",
      consent:
        "Jag godkänner att Saturnushuset sparar mina uppgifter för att kunna kontakta mig om Saturnusvänner.",
      privacy: "Vill du bli borttagen? Mejla info@saturnuskultur.se.",
      submit: "Anmäl mig",
      submitting: "Skickar …",
      successHeading: "Tack!",
      success: "Du är nu anmäld till Saturnusvänner. Vi hör av oss.",
      alreadyHeading: "Du är redan med",
      already: "Den här e-postadressen är redan anmäld till Saturnusvänner. Vi hör av oss.",
      errors: {
        name: "Fyll i ditt namn.",
        email: "Fyll i en giltig e-postadress.",
        phone: "Fyll i ett giltigt telefonnummer, eller lämna fältet tomt.",
        consent: "Du behöver godkänna att vi sparar dina uppgifter.",
        server: "Något gick fel. Försök igen om en stund, eller mejla info@saturnuskultur.se.",
      },
    },
  },
};

export type Dictionary = typeof sv;

const en: Dictionary = {
  meta: {
    title: "Saturnushuset",
    titleFull: "Saturnushuset — a place for culture in Malmö",
    description:
      "Saturnushuset in Malmö is being given new life as a place for culture. On the corner of Lantmannagatan and Ystadsgatan, PLX Kulturförening is bringing the building back to life — with art, music, food, design, performing arts, dance and culture in all its forms, open to everyone.",
    tagline: "Saturnushuset – a place for culture",
    ogLocale: "en_GB",
    imageAlt: "Saturnushuset, drawn in white outline against a starry sky.",
  },
  nav: {
    label: "Main menu",
    archive: "Archive",
    friends: "Saturnusvänner",
    friendsNote: "Get involved",
    language: "Language",
    home: "Saturnushuset, home",
  },
  info: {
    button: "Information",
    heading: "Saturnushuset in Malmö is being given new life as a place for culture",
    paragraphs: [
      "On the corner of Lantmannagatan and Ystadsgatan stands Saturnushuset, a building that has now been empty for 26 years. Essences were once made here, and many people in Malmö still remember the place fondly, as a living part of the city.",
      "Now we are bringing the building back to life.",
      "On 2 July 2026, MKB Fastighets AB signed an agreement to transfer the property. The building will now be run to give Malmö a new place for culture, holding a kaleidoscope of expressions and experiences, open to everyone.",
      "We who will run Saturnushuset, together with the people of Malmö, do so out of love for art, music, food, design, performing arts, dance and culture in all its forms. Behind us are, among other things, twenty years in Kulturföreningen PLX, active in Malmö, Stockholm and Blekinge.",
      "The transfer is being finalised right now. The work is expected to continue until spring 2027, and only then will we get access. The building needs careful renovation, work that will go on for a long time and continue even after the doors have opened.",
    ],
    contact: "Get in touch. We answer as best we can.",
  },
  images: {
    previous: "Previous image",
    next: "Next image",
    close: "Close",
    show: "Show image {n} of {count}",
    position: "Image {n} of {count}",
    alt: "{title}, image {n}",
  },
  archive: {
    title: "Archive",
    heading: "ARCHIVE",
    description: "Past events and projects from Saturnushuset and PLX Kulturförening.",
    lead: "Past events and projects.",
    empty: "Nothing here yet.",
    back: "← Archive",
    program: "Programme",
    photos: "Photos",
    kind: { event: "Event", projekt: "Project" },
  },
  building: {
    title: "The building",
    description:
      "Saturnushuset on the corner of Lantmannagatan and Ystadsgatan in Malmö — the old functionalist building that PLX Kulturförening is bringing back to life as a place for culture.",
  },
  friends: {
    title: "Saturnusvänner",
    heading: "SATURNUSVÄNNER",
    description:
      "Join Saturnusvänner — the friends' association for anyone who wants to get involved in Saturnushuset as a volunteer.",
    lead: "Saturnusvänner (Friends of Saturnus) is the friends' association for anyone who wants to get involved in Saturnushuset as a volunteer.",
    body: "This is the very beginning. We don't yet know how Saturnusvänner will develop, but this is where it starts. Sign up and we will be in touch.",
    form: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      phoneCode: "Country code",
      message: "What would you like to help with?",
      optional: "optional",
      consent:
        "I agree that Saturnushuset may store my details in order to contact me about Saturnusvänner.",
      privacy: "Want to be removed? Email info@saturnuskultur.se.",
      submit: "Sign me up",
      submitting: "Sending …",
      successHeading: "Thank you!",
      success: "You are now signed up to Saturnusvänner. We will be in touch.",
      alreadyHeading: "You are already in",
      already: "This email address is already signed up to Saturnusvänner. We will be in touch.",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number, or leave the field empty.",
        consent: "You need to agree to us storing your details.",
        server: "Something went wrong. Try again in a moment, or email info@saturnuskultur.se.",
      },
    },
  },
};

const dictionaries: Record<Locale, Dictionary> = { sv, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
