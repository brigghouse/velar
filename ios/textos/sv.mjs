export default {
  ui: {
    tabPlan: "Plan",
    heroTitle: "Din webbläsare säger mer om dig än du tror",
    heroText: "Velar blockerar spårare i Safari och guidar dig genom integritetsinställningarna på iPhone. Gratis, öppen källkod och skickar inga data någonstans.",
    enableTitle: "Slå på Velar i Safari",
    openSettings: "Öppna Inställningar",
    featuresTitle: "Vad det gör i Safari",
    limitsTitle: "Vad Velar inte skyddar dig mot",
    noServers: "Velar har inga servrar, konton eller analysverktyg. Den här appen ansluter inte till internet.",
    deviceTitle: "iPhone-inställningar",
    deviceFooter: "iOS låter ingen app läsa eller ändra de här inställningarna. Bocka av dem själv när du har gått igenom dem: bocken sparas bara på den här iPhonen. Namnen är de i iOS 26 och kan skilja sig något i andra versioner.",
    planError: "Det gick inte att läsa in planen.",
    progress: "{done} av {total} klara",
    done: "Klart",
    pending: "Att göra",
  },
  enableSteps: [
    "Öppna den här appen en gång och gå sedan till Inställningar, Appar, Safari.",
    "Tryck på Tillägg och slå på Velar.",
    "I Safari, tryck på knappen i adressfältet och öppna Velar.",
    "Tryck på ”Åtgärda allt som rekommenderas”. Safari utför blockeringen på egen hand.",
  ],
  safariFeatures: [
    "Blockerar spårare, annonsservrar och webbplatser med skadlig kod eller nätfiske.",
    "Valfritt: tvingar fram HTTPS, tar bort kakmeddelanden och widgetar från sociala medier, skickar signalen ”Sälj inte mina data” och tar bort spårningstaggar från länkar.",
    "Visar vilka uppgifter om din iPhone som vilken webbplats som helst kan läsa.",
    "Du kan pausa en webbplats som slutar fungera.",
  ],
  groups: {
    safari: "Safari",
    system: "System",
    apps: "Appar",
    account: "Konto och enhet",
  },
  guides: {
    crossSite: {
      title: "Spåra inte mellan webbplatser",
      path: "Inställningar, Appar, Safari",
      why: "Hindrar samma företag från att känna igen dig på olika webbplatser. Det bör vara på.",
    },
    hideIP: {
      title: "Göm IP-adress",
      path: "Inställningar, Appar, Safari, Göm IP-adress",
      why: "Välj att dölja den för spårare: kända spårare ser då inte längre din IP-adress.",
    },
    fingerprint: {
      title: "Avancerat spårnings- och fingeravtrycksskydd",
      path: "Inställningar, Appar, Safari, Avancerat",
      why: "Välj alternativet som omfattar all surfning. Som standard verkar det bara vid privat surfning.",
    },
    adMeasurement: {
      title: "Integritetsbevarande mätning av annonseffektivitet",
      path: "Inställningar, Appar, Safari, Avancerat",
      why: "Stäng av den så att Safari inte talar om för annonsörer om en annons fungerade.",
    },
    searchSuggestions: {
      title: "Sökmotorförslag",
      path: "Inställningar, Appar, Safari",
      why: "Stäng av dem så att det du skriver inte skickas bokstav för bokstav till sökmotorn.",
    },
    searchEngine: {
      title: "Sökmotor",
      path: "Inställningar, Appar, Safari, Sökmotor",
      why: "Välj en som inte bygger en profil av dig, till exempel DuckDuckGo. Du kan ställa in en annan för privat surfning.",
    },
    fraudWarning: {
      title: "Varna för bedräglig webbplats",
      path: "Inställningar, Appar, Safari",
      why: "Låt den vara på. Den varnar dig innan du öppnar en nätfiskesida.",
    },
    privateLock: {
      title: "Kräv lösenkod för att låsa upp privat surfning",
      path: "Inställningar, Appar, Safari",
      why: "Slå på den så att ingen ser dina privata flikar om de tar upp din iPhone. På iPhone med Face ID nämner inställningen Face ID i stället för lösenkoden.",
    },
    appTracking: {
      title: "Stoppa appar från att be om att få spåra dig",
      path: "Inställningar, Integritet och säkerhet, Spårning",
      why: "Stäng av huvudreglaget på den skärmen så får alla appar ett ”nej” utan att du tillfrågas.",
    },
    appleAds: {
      title: "Personanpassade annonser från Apple",
      path: "Inställningar, Integritet och säkerhet, Apple-reklam",
      why: "Stäng av dem så att Apple inte använder dina data för att välja annonser.",
    },
    analytics: {
      title: "Analys och förbättringar",
      path: "Inställningar, Integritet och säkerhet, Analys och förbättringar",
      why: "Stäng av delningen av användningsdata för iPhone och Siri.",
    },
    mailPrivacy: {
      title: "Integritet i Mail",
      path: "Inställningar, Appar, Mail",
      why: "Slå på integritetsskyddet så att avsändare inte kan se när eller varifrån du öppnar ett mejl.",
    },
    wifiAddress: {
      title: "Privat Wi-Fi-adress",
      path: "Inställningar, Wi-Fi, ”i” bredvid ditt nätverk",
      why: "Låt den privata adressen vara på så att nätverk inte kan känna igen din iPhone på dess fabriksadress.",
    },
    locationApps: {
      title: "Plats per app",
      path: "Inställningar, Integritet och säkerhet, Platstjänster",
      why: "Ge varje app åtkomst bara medan du använder den eller aldrig, och stäng av exakt plats där det inte behövs.",
    },
    appPermissions: {
      title: "Bilder, Kontakter, Mikrofon och Kamera",
      path: "Inställningar, Integritet och säkerhet",
      why: "Gå igenom varje behörighet och ta bort åtkomsten för appar som inte behöver den. För Bilder, ge bara åtkomst till de bilder du väljer.",
    },
    localNetwork: {
      title: "Lokalt nätverk och Bluetooth",
      path: "Inställningar, Integritet och säkerhet",
      why: "Med de här behörigheterna kan en app se vilka andra enheter som finns hemma hos dig. Ta bort dem om appen inte behöver dem.",
    },
    safetyCheck: {
      title: "Säkerhetskontroll",
      path: "Inställningar, Integritet och säkerhet, Säkerhetskontroll",
      why: "Se över vilka du delar plats, bilder och åtkomst med, och bryt allt på en gång om det behövs.",
    },
    passcode: {
      title: "Lösenkod med sex siffror eller fler",
      path: "Inställningar, avsnittet för lösenkod",
      why: "Lösenkoden skyddar allt annat om du tappar bort din iPhone. Slå även på skyddet för stulen enhet.",
    },
    advancedData: {
      title: "Totalsträckskryptering i iCloud",
      path: "Inställningar, ditt namn, iCloud",
      why: "Slå på avancerat dataskydd för att totalsträckskryptera dina säkerhetskopior, bilder och anteckningar. Förvara återställningsnyckeln säkert: Apple kan inte hjälpa dig om du förlorar den.",
    },
  },
  limits: [
    "Det döljer inte din IP-adress för webbplatserna du besöker. För det behövs en pålitlig VPN eller Tor.",
    "Det gör dig inte anonym för någon som är ute efter just dig.",
    "Det verkar bara i Safari. Det kan inte se eller blockera vad andra appar gör.",
    "Det skyddar inte det du själv lämnar ut när du loggar in eller fyller i formulär.",
  ],
};
