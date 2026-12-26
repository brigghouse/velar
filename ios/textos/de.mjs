export default {
  ui: {
    tabPlan: "Plan",
    heroTitle: "Dein Browser verrät mehr über dich, als du denkst",
    heroText: "Velar blockiert Tracker in Safari und führt dich durch die Datenschutzeinstellungen des iPhone. Kostenlos, Open Source und sendet nirgendwohin Daten.",
    enableTitle: "Aktiviere Velar in Safari",
    openSettings: "Einstellungen öffnen",
    featuresTitle: "Was es in Safari tut",
    limitsTitle: "Wovor Velar dich nicht schützt",
    noServers: "Velar hat keine Server, Konten oder Analysedienste. Diese App verbindet sich nicht mit dem Internet.",
    deviceTitle: "iPhone-Einstellungen",
    deviceFooter: "iOS erlaubt keiner App, diese Einstellungen zu lesen oder zu ändern. Hake sie selbst ab, wenn du sie geprüft hast: Der Haken wird nur auf diesem iPhone gespeichert. Die Namen sind die von iOS 26 und können in anderen Versionen leicht abweichen.",
    planError: "Der Plan konnte nicht geladen werden.",
    progress: "{done} von {total} erledigt",
    done: "Erledigt",
    pending: "Offen",
  },
  enableSteps: [
    "Öffne diese App einmal und gehe dann zu Einstellungen, Apps, Safari.",
    "Tippe auf Erweiterungen und schalte Velar ein.",
    "Tippe in Safari auf die Taste in der Adressleiste und öffne Velar.",
    "Tippe auf „Alles Empfohlene beheben“. Safari wendet die Blockierung selbst an.",
  ],
  safariFeatures: [
    "Blockiert Tracker, Werbeserver und Websites mit Schadsoftware oder Phishing.",
    "Optional: erzwingt HTTPS, entfernt Cookie-Hinweise und Social-Media-Widgets, sendet das Signal „Meine Daten nicht verkaufen“ und entfernt Tracking-Zusätze aus Links.",
    "Zeigt dir, welche Angaben über dein iPhone jede Website lesen kann.",
    "Du kannst jede Website pausieren, die nicht mehr funktioniert.",
  ],
  groups: {
    safari: "Safari",
    system: "System",
    apps: "Apps",
    account: "Konto und Gerät",
  },
  guides: {
    crossSite: {
      title: "Cross-Sitetracking verhindern",
      path: "Einstellungen, Apps, Safari",
      why: "Verhindert, dass dasselbe Unternehmen dich auf verschiedenen Websites wiedererkennt. Es sollte eingeschaltet sein.",
    },
    hideIP: {
      title: "IP-Adresse verbergen",
      path: "Einstellungen, Apps, Safari, IP-Adresse verbergen",
      why: "Wähle, sie vor Trackern zu verbergen: Bekannte Tracker sehen deine IP-Adresse dann nicht mehr.",
    },
    fingerprint: {
      title: "Erweiterter Tracking- und Identifizierungsschutz",
      path: "Einstellungen, Apps, Safari, Erweitert",
      why: "Wähle die Option, die das gesamte Surfen abdeckt. Standardmäßig wirkt es nur beim privaten Surfen.",
    },
    adMeasurement: {
      title: "Datenschutzwahrende Werbungsmessung",
      path: "Einstellungen, Apps, Safari, Erweitert",
      why: "Schalte sie aus, damit Safari den Werbetreibenden nicht mitteilt, ob eine Anzeige gewirkt hat.",
    },
    searchSuggestions: {
      title: "Suchmaschinenvorschläge",
      path: "Einstellungen, Apps, Safari",
      why: "Schalte sie aus, damit deine Eingaben nicht Buchstabe für Buchstabe an die Suchmaschine gesendet werden.",
    },
    searchEngine: {
      title: "Suchmaschine",
      path: "Einstellungen, Apps, Safari, Suchmaschine",
      why: "Wähle eine, die kein Profil von dir erstellt, zum Beispiel DuckDuckGo. Für das private Surfen kannst du eine andere festlegen.",
    },
    fraudWarning: {
      title: "Betrugswarnung",
      path: "Einstellungen, Apps, Safari",
      why: "Lass sie eingeschaltet. Sie warnt dich, bevor du eine Phishing-Website öffnest.",
    },
    privateLock: {
      title: "Code zum Entsperren von „Privates Surfen“ anfordern",
      path: "Einstellungen, Apps, Safari",
      why: "Schalte es ein, damit niemand deine privaten Tabs sieht, wenn er dein iPhone in die Hand nimmt. Auf iPhones mit Face ID nennt die Einstellung Face ID statt des Codes.",
    },
    appTracking: {
      title: "Apps daran hindern, nach Tracking zu fragen",
      path: "Einstellungen, Datenschutz & Sicherheit, Tracking",
      why: "Schalte den Hauptschalter auf diesem Bildschirm aus, und jede App erhält ein „Nein“, ohne dich zu fragen.",
    },
    appleAds: {
      title: "Personalisierte Werbung von Apple",
      path: "Einstellungen, Datenschutz & Sicherheit, Apple-Werbung",
      why: "Schalte sie aus, damit Apple deine Daten nicht zur Auswahl von Anzeigen verwendet.",
    },
    analytics: {
      title: "Analyse & Verbesserungen",
      path: "Einstellungen, Datenschutz & Sicherheit, Analyse & Verbesserungen",
      why: "Schalte das Teilen von Nutzungsdaten zu iPhone und Siri aus.",
    },
    mailPrivacy: {
      title: "Datenschutz in Mail",
      path: "Einstellungen, Apps, Mail",
      why: "Schalte den Datenschutz für E-Mails ein, damit Absender nicht erkennen können, wann und von wo du eine E-Mail öffnest.",
    },
    wifiAddress: {
      title: "Private WLAN-Adresse",
      path: "Einstellungen, WLAN, das „i“ neben deinem Netzwerk",
      why: "Lass die private Adresse eingeschaltet, damit Netzwerke dein iPhone nicht an seiner Werksadresse wiedererkennen können.",
    },
    locationApps: {
      title: "Standort pro App",
      path: "Einstellungen, Datenschutz & Sicherheit, Ortungsdienste",
      why: "Erlaube jeder App den Zugriff nur während der Nutzung oder nie, und schalte den genauen Standort aus, wo er nicht gebraucht wird.",
    },
    appPermissions: {
      title: "Fotos, Kontakte, Mikrofon und Kamera",
      path: "Einstellungen, Datenschutz & Sicherheit",
      why: "Geh jede Berechtigung durch und entziehe Apps den Zugriff, die ihn nicht brauchen. Gib bei Fotos nur Zugriff auf die Fotos, die du auswählst.",
    },
    localNetwork: {
      title: "Lokales Netzwerk und Bluetooth",
      path: "Einstellungen, Datenschutz & Sicherheit",
      why: "Mit diesen Berechtigungen kann eine App sehen, welche anderen Geräte in deinem Zuhause sind. Entziehe sie, wenn die App sie nicht braucht.",
    },
    safetyCheck: {
      title: "Sicherheitsprüfung",
      path: "Einstellungen, Datenschutz & Sicherheit, Sicherheitsprüfung",
      why: "Prüfe, mit wem du Standort, Fotos und Zugriffe teilst, und beende bei Bedarf alles auf einmal.",
    },
    passcode: {
      title: "Code mit sechs Ziffern oder mehr",
      path: "Einstellungen, der Abschnitt zum Code",
      why: "Der Code schützt alles andere, wenn du dein iPhone verlierst. Schalte auch den Schutz für gestohlene Geräte ein.",
    },
    advancedData: {
      title: "Ende-zu-Ende-Verschlüsselung in iCloud",
      path: "Einstellungen, dein Name, iCloud",
      why: "Schalte den erweiterten Datenschutz ein, um deine Backups, Fotos und Notizen Ende-zu-Ende zu verschlüsseln. Bewahre den Wiederherstellungsschlüssel sicher auf: Apple kann nicht helfen, wenn du ihn verlierst.",
    },
  },
  limits: [
    "Es verbirgt deine IP-Adresse nicht vor den Websites, die du besuchst. Dafür braucht es ein vertrauenswürdiges VPN oder Tor.",
    "Es macht dich nicht anonym gegenüber jemandem, der es gezielt auf dich abgesehen hat.",
    "Es wirkt nur in Safari. Was andere Apps tun, kann es weder sehen noch blockieren.",
    "Es schützt nicht, was du selbst preisgibst, wenn du dich anmeldest oder Formulare ausfüllst.",
  ],
};
