export default {
  ui: {
    tabPlan: "Plan",
    heroTitle: "Je browser zegt meer over je dan je denkt",
    heroText: "Velar blokkeert trackers in Safari en leidt je door de privacy-instellingen van de iPhone. Gratis, open source en stuurt nergens gegevens heen.",
    enableTitle: "Zet Velar aan in Safari",
    openSettings: "Instellingen openen",
    featuresTitle: "Wat het in Safari doet",
    limitsTitle: "Waartegen Velar je niet beschermt",
    noServers: "Velar heeft geen servers, accounts of statistieken. Deze app maakt geen verbinding met internet.",
    deviceTitle: "iPhone-instellingen",
    deviceFooter: "iOS laat geen enkele app deze instellingen lezen of wijzigen. Vink ze zelf aan als je ze hebt nagekeken: het vinkje wordt alleen op deze iPhone bewaard. De namen zijn die van iOS 26 en kunnen in andere versies iets afwijken.",
    planError: "Het plan kon niet worden geladen.",
    progress: "{done} van {total} gedaan",
    done: "Gedaan",
    pending: "Te doen",
  },
  enableSteps: [
    "Open deze app één keer en ga dan naar Instellingen, Apps, Safari.",
    "Tik op Extensies en zet Velar aan.",
    "Tik in Safari op de knop in de adresbalk en open Velar.",
    "Tik op “Alles wat aanbevolen is oplossen”. Safari past de blokkering zelf toe.",
  ],
  safariFeatures: [
    "Blokkeert trackers, advertentieservers en sites met malware of phishing.",
    "Optioneel: dwingt HTTPS af, verwijdert cookiemeldingen en socialmediawidgets, stuurt het signaal “Verkoop mijn gegevens niet” en haalt trackingcodes uit links.",
    "Laat zien welke gegevens over je iPhone elke website kan lezen.",
    "Je kunt elke site die niet meer werkt pauzeren.",
  ],
  groups: {
    safari: "Safari",
    system: "Systeem",
    apps: "Apps",
    account: "Account en apparaat",
  },
  guides: {
    crossSite: {
      title: "Voorkom cross-sitetracking",
      path: "Instellingen, Apps, Safari",
      why: "Voorkomt dat hetzelfde bedrijf je op verschillende sites herkent. Dit hoort aan te staan.",
    },
    hideIP: {
      title: "Verberg IP-adres",
      path: "Instellingen, Apps, Safari, Verberg IP-adres",
      why: "Kies ervoor het voor trackers te verbergen: bekende trackers zien je IP-adres dan niet meer.",
    },
    fingerprint: {
      title: "Geavanceerde bescherming voor tracking en fingerprinting",
      path: "Instellingen, Apps, Safari, Geavanceerd",
      why: "Kies de optie die al het surfen omvat. Standaard werkt dit alleen in de privémodus.",
    },
    adMeasurement: {
      title: "Bescherm privacy in reclame",
      path: "Instellingen, Apps, Safari, Geavanceerd",
      why: "Zet dit uit, zodat Safari adverteerders niet vertelt of een advertentie heeft gewerkt.",
    },
    searchSuggestions: {
      title: "Zoekmachinesuggesties",
      path: "Instellingen, Apps, Safari",
      why: "Zet ze uit, zodat wat je typt niet letter voor letter naar de zoekmachine wordt gestuurd.",
    },
    searchEngine: {
      title: "Zoekmachine",
      path: "Instellingen, Apps, Safari, Zoekmachine",
      why: "Kies er een die geen profiel van je maakt, zoals DuckDuckGo. Voor de privémodus kun je een andere instellen.",
    },
    fraudWarning: {
      title: "Meld frauduleuze websites",
      path: "Instellingen, Apps, Safari",
      why: "Laat dit aan staan. Je krijgt een waarschuwing voordat je een phishingsite opent.",
    },
    privateLock: {
      title: "Toegangscode vereist om de privémodus te ontgrendelen",
      path: "Instellingen, Apps, Safari",
      why: "Zet dit aan, zodat niemand je privétabbladen ziet als die je iPhone oppakt. Op iPhones met Face ID noemt de instelling Face ID in plaats van de toegangscode.",
    },
    appTracking: {
      title: "Voorkomen dat apps vragen je te volgen",
      path: "Instellingen, Privacy en beveiliging, Tracking",
      why: "Zet de hoofdschakelaar op dat scherm uit en elke app krijgt een “nee” zonder het je te vragen.",
    },
    appleAds: {
      title: "Gepersonaliseerde reclame van Apple",
      path: "Instellingen, Privacy en beveiliging, Apple reclame",
      why: "Zet dit uit, zodat Apple je gegevens niet gebruikt om advertenties te kiezen.",
    },
    analytics: {
      title: "Analyse en verbeteringen",
      path: "Instellingen, Privacy en beveiliging, Analyse en verbeteringen",
      why: "Zet het delen van gebruiksgegevens van iPhone en Siri uit.",
    },
    mailPrivacy: {
      title: "Privacy in Mail",
      path: "Instellingen, Apps, Mail",
      why: "Zet de privacybescherming aan, zodat afzenders niet kunnen zien wanneer of waar je een e-mail opent.",
    },
    wifiAddress: {
      title: "Privé-wifi-adres",
      path: "Instellingen, Wifi, de “i” naast je netwerk",
      why: "Houd het privéadres aan, zodat netwerken je iPhone niet aan het fabrieksadres kunnen herkennen.",
    },
    locationApps: {
      title: "Locatie per app",
      path: "Instellingen, Privacy en beveiliging, Locatievoorzieningen",
      why: "Geef elke app alleen toegang tijdens het gebruik of nooit, en zet de precieze locatie uit waar die niet nodig is.",
    },
    appPermissions: {
      title: "Foto’s, Contacten, Microfoon en Camera",
      path: "Instellingen, Privacy en beveiliging",
      why: "Loop elke toestemming na en trek de toegang in van apps die deze niet nodig hebben. Geef bij Foto’s alleen toegang tot de foto’s die je kiest.",
    },
    localNetwork: {
      title: "Lokaal netwerk en Bluetooth",
      path: "Instellingen, Privacy en beveiliging",
      why: "Met deze toestemmingen kan een app zien welke andere apparaten er bij je thuis zijn. Trek ze in als de app ze niet nodig heeft.",
    },
    safetyCheck: {
      title: "Veiligheidscontrole",
      path: "Instellingen, Privacy en beveiliging, Veiligheidscontrole",
      why: "Controleer met wie je je locatie, foto’s en toegang deelt, en stop zo nodig alles in één keer.",
    },
    passcode: {
      title: "Toegangscode van zes cijfers of meer",
      path: "Instellingen, het onderdeel voor de toegangscode",
      why: "De toegangscode beschermt al het andere als je je iPhone kwijtraakt. Zet ook de bescherming bij diefstal van het apparaat aan.",
    },
    advancedData: {
      title: "End-to-endversleuteling in iCloud",
      path: "Instellingen, je naam, iCloud",
      why: "Zet de geavanceerde gegevensbescherming aan om je reservekopieën, foto’s en notities end-to-end te versleutelen. Bewaar de herstelsleutel goed: Apple kan niet helpen als je die kwijtraakt.",
    },
  },
  limits: [
    "Het verbergt je IP-adres niet voor de sites die je bezoekt. Daarvoor heb je een betrouwbare VPN of Tor nodig.",
    "Het maakt je niet anoniem voor iemand die het op jou gemunt heeft.",
    "Het werkt alleen in Safari. Het kan niet zien of blokkeren wat andere apps doen.",
    "Het beschermt niet wat je zelf afgeeft wanneer je inlogt of formulieren invult.",
  ],
};
