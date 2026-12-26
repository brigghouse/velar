export default {
  ui: {
    tabPlan: "Plan",
    heroTitle: "Browserul tău spune despre tine mai mult decât crezi",
    heroText: "Velar blochează elementele de urmărire în Safari și te ghidează prin configurările de intimitate ale iPhone-ului. Gratuit, cu sursă deschisă și nu trimite date nicăieri.",
    enableTitle: "Activează Velar în Safari",
    openSettings: "Deschide Configurări",
    featuresTitle: "Ce face în Safari",
    limitsTitle: "De ce nu te protejează Velar",
    noServers: "Velar nu are servere, conturi sau statistici de utilizare. Această aplicație nu se conectează la internet.",
    deviceTitle: "Configurări iPhone",
    deviceFooter: "iOS nu permite niciunei aplicații să citească sau să modifice aceste configurări. Bifează-le tu după ce le verifici: bifa este salvată doar pe acest iPhone. Denumirile sunt cele din iOS 26 și pot diferi ușor în alte versiuni.",
    planError: "Planul nu a putut fi încărcat.",
    progress: "Făcute: {done} din {total}",
    done: "Făcut",
    pending: "De făcut",
  },
  enableSteps: [
    "Deschide o dată această aplicație, apoi mergi la Configurări, Aplicații, Safari.",
    "Atinge Extensii și activează Velar.",
    "În Safari, atinge butonul din bara de adrese și deschide Velar.",
    "Atinge „Repară tot ce este recomandat”. Safari aplică singur blocarea.",
  ],
  safariFeatures: [
    "Blochează elementele de urmărire, serverele de reclame și site-urile cu programe malware sau phishing.",
    "Opțional: forțează HTTPS, elimină mesajele despre cookie-uri și widgeturile de rețele sociale, trimite semnalul „nu îmi vinde datele” și scoate etichetele de urmărire din linkuri.",
    "Îți arată ce informații despre iPhone-ul tău poate citi orice site.",
    "Poți suspenda Velar pe orice site care nu mai funcționează.",
  ],
  groups: {
    safari: "Safari",
    system: "Sistem",
    apps: "Aplicații",
    account: "Cont și dispozitiv",
  },
  guides: {
    crossSite: {
      title: "Neurmărire pe site‑uri multiple",
      path: "Configurări, Aplicații, Safari",
      why: "Împiedică aceeași companie să te recunoască pe site-uri diferite. Ar trebui să fie activată.",
    },
    hideIP: {
      title: "Ascundere adresă IP",
      path: "Configurări, Aplicații, Safari, Ascundere adresă IP",
      why: "Alege să o ascunzi de elementele de urmărire: cele cunoscute nu îți mai văd adresa IP.",
    },
    fingerprint: {
      title: "Protecție avansată împotriva urmăririi și amprentării",
      path: "Configurări, Aplicații, Safari, Avansat",
      why: "Alege opțiunea care acoperă toată navigarea. În mod prestabilit acționează doar în navigarea privată.",
    },
    adMeasurement: {
      title: "Măsurarea reclamelor cu protejarea intimității",
      path: "Configurări, Aplicații, Safari, Avansat",
      why: "Dezactiveaz-o ca Safari să nu le spună agenților de publicitate dacă o reclamă a funcționat.",
    },
    searchSuggestions: {
      title: "Sugestii motor de căutare",
      path: "Configurări, Aplicații, Safari",
      why: "Dezactivează-le ca ce scrii să nu fie trimis literă cu literă motorului de căutare.",
    },
    searchEngine: {
      title: "Motor de căutare",
      path: "Configurări, Aplicații, Safari, Motor de căutare",
      why: "Alege unul care nu îți face profil, cum ar fi DuckDuckGo. Poți seta altul pentru navigarea privată.",
    },
    fraudWarning: {
      title: "Avertizare de site fraudulos",
      path: "Configurări, Aplicații, Safari",
      why: "Las-o activată. Te avertizează înainte să deschizi un site de phishing.",
    },
    privateLock: {
      title: "Solicitare cod acces pentru deblocarea navigării private",
      path: "Configurări, Aplicații, Safari",
      why: "Activeaz-o ca nimeni să nu îți vadă filele private dacă îți ia iPhone-ul. Pe iPhone-urile cu Face ID, configurarea menționează Face ID în locul codului de acces.",
    },
    appTracking: {
      title: "Oprește cererile de urmărire din aplicații",
      path: "Configurări, Intimitate și securitate, Urmărire",
      why: "Dezactivează comutatorul principal de pe acel ecran și fiecare aplicație primește un „nu” fără să te mai întrebe.",
    },
    appleAds: {
      title: "Reclame personalizate de la Apple",
      path: "Configurări, Intimitate și securitate, Publicitate Apple",
      why: "Dezactivează-le ca Apple să nu îți folosească datele pentru a alege reclame.",
    },
    analytics: {
      title: "Analiză și îmbunătățiri",
      path: "Configurări, Intimitate și securitate, Analiză și îmbunătățiri",
      why: "Dezactivează partajarea datelor de utilizare a iPhone-ului și a Siri.",
    },
    mailPrivacy: {
      title: "Intimitate în Mail",
      path: "Configurări, Aplicații, Mail",
      why: "Activează protejarea intimității ca expeditorii să nu afle când și de unde deschizi un e-mail.",
    },
    wifiAddress: {
      title: "Adresă Wi-Fi privată",
      path: "Configurări, Wi-Fi, „i” de lângă rețeaua ta",
      why: "Păstrează adresa privată activată ca rețelele să nu îți poată recunoaște iPhone-ul după adresa din fabrică.",
    },
    locationApps: {
      title: "Locația pentru fiecare aplicație",
      path: "Configurări, Intimitate și securitate, Servicii de localizare",
      why: "Pentru fiecare aplicație, permite accesul doar cât o folosești sau deloc și dezactivează locația exactă unde nu este necesară.",
    },
    appPermissions: {
      title: "Poze, Contacte, Microfon și Cameră",
      path: "Configurări, Intimitate și securitate",
      why: "Ia fiecare permisiune la rând și retrage accesul aplicațiilor care nu au nevoie de el. La Poze, dă acces doar la pozele pe care le alegi.",
    },
    localNetwork: {
      title: "Rețea locală și Bluetooth",
      path: "Configurări, Intimitate și securitate",
      why: "Cu aceste permisiuni, o aplicație poate vedea ce alte dispozitive sunt în casa ta. Retrage-le dacă aplicația nu are nevoie de ele.",
    },
    safetyCheck: {
      title: "Verificarea siguranței",
      path: "Configurări, Intimitate și securitate, Verificarea siguranței",
      why: "Verifică cu cine partajezi locația, pozele și accesul și, la nevoie, oprește totul dintr-o dată.",
    },
    passcode: {
      title: "Cod de acces de șase cifre sau mai multe",
      path: "Configurări, secțiunea codului de acces",
      why: "Codul de acces protejează tot restul dacă pierzi iPhone-ul. Activează și protecția în caz de furt al dispozitivului.",
    },
    advancedData: {
      title: "Criptare de la un capăt la altul în iCloud",
      path: "Configurări, numele tău, iCloud",
      why: "Activează protecția avansată a datelor ca să criptezi de la un capăt la altul copiile de siguranță, pozele și notițele. Păstrează în siguranță cheia de recuperare: Apple nu te poate ajuta dacă o pierzi.",
    },
  },
  limits: [
    "Nu îți ascunde adresa IP de site-urile pe care le vizitezi. Pentru asta ai nevoie de un VPN de încredere sau de Tor.",
    "Nu te face anonim față de cineva care te urmărește în mod special.",
    "Acționează doar în Safari. Nu poate vedea sau bloca ce fac alte aplicații.",
    "Nu protejează ce oferi chiar tu când te conectezi sau completezi formulare.",
  ],
};
