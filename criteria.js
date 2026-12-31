// Criteria: what we check, why, and what a person can do about it.
// "level" is how serious a mismatch is. A person decides these, never an AI.
export const CRITERIA_VERSION = "0.1 (demo)";

export const TOPICS = [
  { id: "collect", name: { en: "What it collects", nl: "Wat de app verzamelt" } },
  { id: "share", name: { en: "Who receives it", nl: "Wie het ontvangt" } },
  { id: "ai", name: { en: "How AI is used", nl: "Hoe AI wordt gebruikt" } },
  { id: "control", name: { en: "Your control", nl: "Jouw controle" } },
  { id: "security", name: { en: "Security", nl: "Beveiliging" } },
];

export const CRITERIA = [
  { id: "minimum", topic: "collect", level: "concern", source: "GDPR Art. 5(1)(c)",
    q: { en: "Does the app ask only for information it needs?", nl: "Vraagt de app alleen informatie die nodig is?" },
    act: { en: "Leave optional fields empty and refuse permissions the app does not need.", nl: "Laat optionele velden leeg en weiger toestemmingen die de app niet nodig heeft." } },
  { id: "health", topic: "collect", level: "serious", source: "GDPR Art. 6 and 9",
    q: { en: "Does it explain why it may use your health information?", nl: "Legt de app uit waarom die je gezondheidsgegevens mag gebruiken?" },
    act: { en: "Do not type a diagnosis, medicine or crisis details until this is clear.", nl: "Typ geen diagnose, medicijn of crisisdetails tot dit duidelijk is." } },
  { id: "named", topic: "share", level: "serious", source: "GDPR Art. 13(1)(e)",
    q: { en: "Does the privacy policy tell you who receives your data?", nl: "Staat in het privacybeleid wie je gegevens ontvangt?" },
    act: { en: "Ask the company in writing who receives your data.", nl: "Vraag het bedrijf schriftelijk wie je gegevens ontvangt." } },
  { id: "ads", topic: "share", level: "serious", source: "GDPR Art. 9; ePrivacy Directive Art. 5(3)",
    q: { en: "Is the app free of advertising trackers?", nl: "Is de app vrij van advertentietrackers?" },
    act: { en: "Turn off ad tracking in your phone settings, or choose an app without ad trackers.", nl: "Zet advertentietracking uit op je telefoon, of kies een app zonder advertentietrackers." } },
  { id: "abroad", topic: "share", level: "concern", source: "GDPR Art. 13(1)(f)",
    q: { en: "Does it say whether data leaves Europe?", nl: "Staat er of gegevens Europa verlaten?" },
    act: { en: "Ask in which countries your data is stored.", nl: "Vraag in welke landen je gegevens worden bewaard." } },
  { id: "isai", topic: "ai", level: "serious", source: "EU AI Act Art. 50(1)",
    q: { en: "Is it clear that you are talking to an AI?", nl: "Is duidelijk dat je met een AI praat?" },
    act: { en: "Remember that no person is reading or helping in this chat.", nl: "Bedenk dat er in deze chat geen mens meeleest of helpt." } },
  { id: "provider", topic: "ai", level: "concern", source: "GDPR Art. 13(1)(e)",
    q: { en: "Does it name the AI company that receives your chats?", nl: "Noemt de app het AI-bedrijf dat je chats ontvangt?" },
    act: { en: "Ask which AI company processes your chats.", nl: "Vraag welk AI-bedrijf je chats verwerkt." } },
  { id: "training", topic: "ai", level: "serious", source: "GDPR Art. 5(1)(b), 6 and 9",
    q: { en: "Can you stop your chats from being used to train AI?", nl: "Kun je voorkomen dat je chats worden gebruikt om AI te trainen?" },
    act: { en: "Turn off AI training in the settings. If you cannot, do not share personal details.", nl: "Zet AI-training uit in de instellingen. Kan dat niet, deel dan geen persoonlijke details." } },
  { id: "crisis", topic: "ai", level: "serious", source: "Good practice, not a specific legal duty",
    q: { en: "Does it point you to human help in a crisis?", nl: "Verwijst de app bij een crisis naar menselijke hulp?" },
    act: { en: "Do not rely on this app in a crisis. Contact your doctor, a crisis line or 112.", nl: "Vertrouw bij een crisis niet op deze app. Bel je huisarts, een crisislijn of 112." } },
  { id: "delete", topic: "control", level: "serious", source: "GDPR Art. 17",
    q: { en: "Can you delete your chats and your account?", nl: "Kun je je chats en je account verwijderen?" },
    act: { en: "Send the deletion request below.", nl: "Stuur het verwijderverzoek hieronder." } },
  { id: "copy", topic: "control", level: "concern", source: "GDPR Art. 15 and 20",
    q: { en: "Can you get a copy of your data?", nl: "Kun je een kopie van je gegevens krijgen?" },
    act: { en: "Ask the company for a copy of your data.", nl: "Vraag het bedrijf om een kopie van je gegevens." } },
  { id: "howlong", topic: "control", level: "concern", source: "GDPR Art. 13(2)(a)",
    q: { en: "Does it say how long your data is kept?", nl: "Staat er hoe lang je gegevens worden bewaard?" },
    act: { en: "Delete old chats yourself from time to time.", nl: "Verwijder oude chats af en toe zelf." } },
  { id: "noname", topic: "control", level: "concern", source: "Good practice; see GDPR Art. 25",
    q: { en: "Can you use it without your real name?", nl: "Kun je de app gebruiken zonder je echte naam?" },
    act: { en: "Use a nickname and a separate email address if the terms allow it.", nl: "Gebruik een bijnaam en een apart e-mailadres als de voorwaarden dat toestaan." } },
  { id: "encrypted", topic: "security", level: "serious", source: "GDPR Art. 32",
    q: { en: "Is your data sent over a secure connection?", nl: "Worden je gegevens via een beveiligde verbinding verstuurd?" },
    act: { en: "Do not use the app on public wifi, and share nothing sensitive.", nl: "Gebruik de app niet op openbare wifi en deel niets gevoeligs." } },
  { id: "twostep", topic: "security", level: "concern", source: "Good practice; see GDPR Art. 32",
    q: { en: "Can you protect your account with a second step?", nl: "Kun je je account met een tweede stap beveiligen?" },
    act: { en: "Use a strong password that you use nowhere else.", nl: "Gebruik een sterk wachtwoord dat je nergens anders gebruikt." } },
];

// Dutch names for the laws and labels in "source".
export const sourceText = (source, lang) =>
  lang !== "nl" ? source : source
    .replace("Good practice, not a specific legal duty", "Goede praktijk, geen specifieke wettelijke plicht")
    .replace("Good practice; see", "Goede praktijk; zie")
    .replace("ePrivacy Directive", "ePrivacyrichtlijn")
    .replace("EU AI Act", "Europese AI-verordening")
    .replace("GDPR", "AVG").replace(" and ", " en ").replaceAll("Art.", "art.");
