export default {
  ui: {
    tabPlan: "Plán",
    heroTitle: "Váš prohlížeč o vás prozrazuje víc, než si myslíte",
    heroText: "Velar blokuje sledovací prvky v Safari a provede vás nastavením soukromí na iPhonu. Zdarma, s otevřeným zdrojovým kódem a nikam neposílá žádná data.",
    enableTitle: "Zapněte Velar v Safari",
    openSettings: "Otevřít Nastavení",
    featuresTitle: "Co dělá v Safari",
    limitsTitle: "Před čím vás Velar nechrání",
    noServers: "Velar nemá žádné servery, účty ani analytiku. Tato aplikace se nepřipojuje k internetu.",
    deviceTitle: "Nastavení iPhonu",
    deviceFooter: "iOS nedovolí žádné aplikaci tato nastavení číst ani měnit. Po kontrole si je odškrtněte sami: zaškrtnutí se ukládá jen v tomto iPhonu. Názvy odpovídají iOS 26 a v jiných verzích se mohou mírně lišit.",
    planError: "Plán se nepodařilo načíst.",
    progress: "Hotovo: {done} z {total}",
    done: "Hotovo",
    pending: "Zbývá",
  },
  enableSteps: [
    "Jednou otevřete tuto aplikaci a pak přejděte do Nastavení, Aplikace, Safari.",
    "Klepněte na Rozšíření a zapněte Velar.",
    "V Safari klepněte na tlačítko v řádku adresy a otevřete Velar.",
    "Klepněte na „Opravit vše doporučené“. Safari pak blokování uplatní samo.",
  ],
  safariFeatures: [
    "Blokuje sledovací prvky, reklamní servery a weby s malwarem nebo phishingem.",
    "Volitelně: vynucuje HTTPS, odstraňuje lišty o cookie a widgety sociálních sítí, posílá signál „neprodávejte moje údaje“ a odstraňuje sledovací značky z odkazů.",
    "Ukáže vám, které údaje o vašem iPhonu může přečíst jakýkoli web.",
    "Na každém webu, který přestane fungovat, můžete Velar pozastavit.",
  ],
  groups: {
    safari: "Safari",
    system: "Systém",
    apps: "Aplikace",
    account: "Účet a zařízení",
  },
  guides: {
    crossSite: {
      title: "Nesledovat napříč stránkami",
      path: "Nastavení, Aplikace, Safari",
      why: "Brání téže firmě, aby vás poznávala na různých webech. Mělo by být zapnuté.",
    },
    hideIP: {
      title: "Skrýt IP adresu",
      path: "Nastavení, Aplikace, Safari, Skrýt IP adresu",
      why: "Zvolte skrytí před sledovacími prvky: známé sledovací prvky přestanou vaši IP adresu vidět.",
    },
    fingerprint: {
      title: "Pokročilá ochrana před sledováním a fingerprintingem",
      path: "Nastavení, Aplikace, Safari, Pokročilé",
      why: "Zvolte možnost, která pokrývá veškeré prohlížení. Ve výchozím nastavení působí jen při anonymním prohlížení.",
    },
    adMeasurement: {
      title: "Vyhodnocování reklamy při zachování soukromí",
      path: "Nastavení, Aplikace, Safari, Pokročilé",
      why: "Vypněte, aby Safari nesdělovalo inzerentům, zda reklama zabrala.",
    },
    searchSuggestions: {
      title: "Doporučení vyhledávače",
      path: "Nastavení, Aplikace, Safari",
      why: "Vypněte je, aby se to, co píšete, neposílalo vyhledávači písmeno po písmenu.",
    },
    searchEngine: {
      title: "Vyhledávač",
      path: "Nastavení, Aplikace, Safari, Vyhledávač",
      why: "Vyberte takový, který vás neprofiluje, například DuckDuckGo. Pro anonymní prohlížení můžete nastavit jiný.",
    },
    fraudWarning: {
      title: "Varovat před podvodnými stránkami",
      path: "Nastavení, Aplikace, Safari",
      why: "Nechte zapnuté. Varuje vás dřív, než otevřete phishingový web.",
    },
    privateLock: {
      title: "Pro odemknutí anonymního prohlížení vyžadovat přístupový kód",
      path: "Nastavení, Aplikace, Safari",
      why: "Zapněte, aby nikdo neviděl vaše anonymní panely, když vezme váš iPhone do ruky. Na iPhonech s Face ID je v názvu nastavení Face ID místo přístupového kódu.",
    },
    appTracking: {
      title: "Zakažte aplikacím žádat o sledování",
      path: "Nastavení, Soukromí a zabezpečení, Sledování",
      why: "Vypněte hlavní přepínač na této obrazovce a každá aplikace dostane „ne“, aniž by se vás ptala.",
    },
    appleAds: {
      title: "Personalizované reklamy od Applu",
      path: "Nastavení, Soukromí a zabezpečení, Reklama Apple",
      why: "Vypněte je, aby Apple nepoužíval vaše údaje k výběru reklam.",
    },
    analytics: {
      title: "Analýza a vylepšování",
      path: "Nastavení, Soukromí a zabezpečení, Analýza a vylepšování",
      why: "Vypněte sdílení údajů o používání iPhonu a Siri.",
    },
    mailPrivacy: {
      title: "Soukromí v aplikaci Mail",
      path: "Nastavení, Aplikace, Mail",
      why: "Zapněte ochranu soukromí, aby odesílatelé nezjistili, kdy a odkud e-mail otevřete.",
    },
    wifiAddress: {
      title: "Soukromá adresa Wi-Fi",
      path: "Nastavení, Wi-Fi, „i“ vedle vaší sítě",
      why: "Nechte soukromou adresu zapnutou, aby sítě nemohly váš iPhone poznat podle tovární adresy.",
    },
    locationApps: {
      title: "Poloha pro jednotlivé aplikace",
      path: "Nastavení, Soukromí a zabezpečení, Polohové služby",
      why: "Každé aplikaci povolte přístup jen během používání, nebo vůbec, a vypněte přesnou polohu tam, kde není potřeba.",
    },
    appPermissions: {
      title: "Fotky, Kontakty, Mikrofon a Fotoaparát",
      path: "Nastavení, Soukromí a zabezpečení",
      why: "Projděte každé oprávnění a odeberte přístup aplikacím, které ho nepotřebují. U Fotek povolte přístup jen k fotkám, které sami vyberete.",
    },
    localNetwork: {
      title: "Místní síť a Bluetooth",
      path: "Nastavení, Soukromí a zabezpečení",
      why: "S těmito oprávněními může aplikace vidět, jaká další zařízení máte doma. Pokud je aplikace nepotřebuje, odeberte je.",
    },
    safetyCheck: {
      title: "Bezpečnostní kontrola",
      path: "Nastavení, Soukromí a zabezpečení, Bezpečnostní kontrola",
      why: "Zkontrolujte, s kým sdílíte polohu, fotky a přístup, a v případě potřeby vše ukončete najednou.",
    },
    passcode: {
      title: "Kód o šesti a více číslicích",
      path: "Nastavení, oddíl s přístupovým kódem",
      why: "Kód chrání všechno ostatní, když iPhone ztratíte. Zapněte také ochranu pro případ krádeže zařízení.",
    },
    advancedData: {
      title: "Koncové šifrování na iCloudu",
      path: "Nastavení, vaše jméno, iCloud",
      why: "Zapněte pokročilou ochranu dat, aby se zálohy, fotky a poznámky šifrovaly koncovým šifrováním. Klíč pro obnovení si pečlivě uschovejte: pokud ho ztratíte, Apple vám nepomůže.",
    },
  },
  limits: [
    "Neskrývá vaši IP adresu před weby, které navštěvujete. K tomu je potřeba důvěryhodná VPN nebo Tor.",
    "Nezajistí vám anonymitu před někým, kdo se zaměřuje přímo na vás.",
    "Působí jen v Safari. Nevidí ani neblokuje, co dělají jiné aplikace.",
    "Nechrání to, co předáváte vy při přihlášení nebo ve formulářích.",
  ],
};
