export default {
  ui: {
    tabPlan: "Plan",
    heroTitle: "Twoja przeglądarka mówi o Tobie więcej, niż myślisz",
    heroText: "Velar blokuje elementy śledzące w Safari i prowadzi Cię przez ustawienia prywatności iPhone’a. Darmowy, z otwartym kodem źródłowym i nigdzie nie wysyła żadnych danych.",
    enableTitle: "Włącz Velar w Safari",
    openSettings: "Otwórz Ustawienia",
    featuresTitle: "Co robi w Safari",
    limitsTitle: "Przed czym Velar Cię nie chroni",
    noServers: "Velar nie ma serwerów, kont ani analityki. Ta aplikacja nie łączy się z internetem.",
    deviceTitle: "Ustawienia iPhone’a",
    deviceFooter: "iOS nie pozwala żadnej aplikacji odczytywać ani zmieniać tych ustawień. Zaznacz je samodzielnie po sprawdzeniu: zaznaczenie jest przechowywane tylko na tym iPhonie. Nazwy pochodzą z iOS 26 i w innych wersjach mogą się nieco różnić.",
    planError: "Nie udało się wczytać planu.",
    progress: "Wykonane: {done} z {total}",
    done: "Wykonane",
    pending: "Do zrobienia",
  },
  enableSteps: [
    "Otwórz tę aplikację raz, a potem przejdź do: Ustawienia, Aplikacje, Safari.",
    "Stuknij Rozszerzenia i włącz Velar.",
    "W Safari stuknij przycisk na pasku adresu i otwórz Velar.",
    "Stuknij „Napraw wszystko, co zalecane”. Safari samo zastosuje blokowanie.",
  ],
  safariFeatures: [
    "Blokuje elementy śledzące, serwery reklam oraz strony ze złośliwym oprogramowaniem lub phishingiem.",
    "Opcjonalnie: wymusza HTTPS, usuwa komunikaty o cookie i widżety społecznościowe, wysyła sygnał „nie sprzedawaj moich danych” i usuwa znaczniki śledzące z linków.",
    "Pokazuje, jakie informacje o Twoim iPhonie może odczytać każda strona.",
    "Możesz wstrzymać Velar na każdej stronie, która przestanie działać.",
  ],
  groups: {
    safari: "Safari",
    system: "System",
    apps: "Aplikacje",
    account: "Konto i urządzenie",
  },
  guides: {
    crossSite: {
      title: "Blokuj śledzenie poza witryną",
      path: "Ustawienia, Aplikacje, Safari",
      why: "Nie pozwala tej samej firmie rozpoznawać Cię na różnych stronach. Powinno być włączone.",
    },
    hideIP: {
      title: "Ukrywaj adres IP",
      path: "Ustawienia, Aplikacje, Safari, Ukrywaj adres IP",
      why: "Wybierz ukrywanie go przed elementami śledzącymi: znane elementy śledzące przestaną widzieć Twój adres IP.",
    },
    fingerprint: {
      title: "Zaawansowana ochrona (śledzenie i fingerprinting)",
      path: "Ustawienia, Aplikacje, Safari, Zaawansowane",
      why: "Wybierz opcję obejmującą całe przeglądanie. Domyślnie ochrona działa tylko w trybie przeglądania prywatnego.",
    },
    adMeasurement: {
      title: "Miary dot. reklam zachowujące prywatność",
      path: "Ustawienia, Aplikacje, Safari, Zaawansowane",
      why: "Wyłącz, aby Safari nie informowało reklamodawców, czy reklama zadziałała.",
    },
    searchSuggestions: {
      title: "Sugestie wyszukiwarki",
      path: "Ustawienia, Aplikacje, Safari",
      why: "Wyłącz je, aby to, co piszesz, nie było wysyłane litera po literze do wyszukiwarki.",
    },
    searchEngine: {
      title: "Wyszukiwanie",
      path: "Ustawienia, Aplikacje, Safari, Wyszukiwanie",
      why: "Wybierz wyszukiwarkę, która Cię nie profiluje, na przykład DuckDuckGo. Dla przeglądania prywatnego możesz ustawić inną.",
    },
    fraudWarning: {
      title: "Alerty o fałszywych witrynach",
      path: "Ustawienia, Aplikacje, Safari",
      why: "Zostaw włączone. Ostrzega Cię przed otwarciem strony phishingowej.",
    },
    privateLock: {
      title: "Wymagaj kodu do odblokowywania przeglądania prywatnego",
      path: "Ustawienia, Aplikacje, Safari",
      why: "Włącz, aby nikt nie zobaczył Twoich prywatnych kart, gdy weźmie Twojego iPhone’a. Na iPhone’ach z Face ID ustawienie wymienia Face ID zamiast kodu.",
    },
    appTracking: {
      title: "Zablokuj aplikacjom prośby o śledzenie",
      path: "Ustawienia, Prywatność i ochrona, Śledzenie",
      why: "Wyłącz główny przełącznik na tym ekranie, a każda aplikacja dostanie odpowiedź „nie” bez pytania Cię.",
    },
    appleAds: {
      title: "Spersonalizowane reklamy od Apple",
      path: "Ustawienia, Prywatność i ochrona, Reklamy Apple",
      why: "Wyłącz je, aby Apple nie używało Twoich danych do wybierania reklam.",
    },
    analytics: {
      title: "Analizy i udoskonalenia",
      path: "Ustawienia, Prywatność i ochrona, Analizy i udoskonalenia",
      why: "Wyłącz udostępnianie danych o korzystaniu z iPhone’a i Siri.",
    },
    mailPrivacy: {
      title: "Prywatność w Mail",
      path: "Ustawienia, Aplikacje, Mail",
      why: "Włącz ochronę prywatności, aby nadawcy nie wiedzieli, kiedy ani skąd otwierasz wiadomość.",
    },
    wifiAddress: {
      title: "Prywatny adres Wi-Fi",
      path: "Ustawienia, Wi-Fi, „i” obok Twojej sieci",
      why: "Zostaw prywatny adres włączony, aby sieci nie mogły rozpoznawać Twojego iPhone’a po adresie fabrycznym.",
    },
    locationApps: {
      title: "Lokalizacja dla każdej aplikacji",
      path: "Ustawienia, Prywatność i ochrona, Usługi lokalizacji",
      why: "Każdej aplikacji pozwól na dostęp tylko podczas używania albo wcale i wyłącz dokładną lokalizację tam, gdzie nie jest potrzebna.",
    },
    appPermissions: {
      title: "Zdjęcia, Kontakty, Mikrofon i Aparat",
      path: "Ustawienia, Prywatność i ochrona",
      why: "Przejrzyj każde uprawnienie i odbierz dostęp aplikacjom, które go nie potrzebują. W przypadku Zdjęć daj dostęp tylko do wybranych przez siebie zdjęć.",
    },
    localNetwork: {
      title: "Sieć lokalna i Bluetooth",
      path: "Ustawienia, Prywatność i ochrona",
      why: "Mając te uprawnienia, aplikacja może widzieć, jakie inne urządzenia są w Twoim domu. Odbierz je, jeśli aplikacja ich nie potrzebuje.",
    },
    safetyCheck: {
      title: "Kontrola bezpieczeństwa",
      path: "Ustawienia, Prywatność i ochrona, Kontrola bezpieczeństwa",
      why: "Sprawdź, komu udostępniasz lokalizację, zdjęcia i dostęp, a w razie potrzeby odetnij to wszystko naraz.",
    },
    passcode: {
      title: "Kod z co najmniej sześciu cyfr",
      path: "Ustawienia, sekcja kodu",
      why: "Kod chroni całą resztę, jeśli zgubisz iPhone’a. Włącz też ochronę na wypadek kradzieży urządzenia.",
    },
    advancedData: {
      title: "Szyfrowanie end-to-end w iCloud",
      path: "Ustawienia, Twoje imię i nazwisko, iCloud",
      why: "Włącz zaawansowaną ochronę danych, aby szyfrować end-to-end kopie zapasowe, zdjęcia i notatki. Dobrze przechowuj klucz odzyskiwania: Apple nie pomoże, jeśli go zgubisz.",
    },
  },
  limits: [
    "Nie ukrywa Twojego adresu IP przed odwiedzanymi stronami. Do tego potrzebna jest godna zaufania sieć VPN lub Tor.",
    "Nie zapewnia anonimowości wobec kogoś, kto bierze Cię na cel.",
    "Działa tylko w Safari. Nie widzi ani nie blokuje tego, co robią inne aplikacje.",
    "Nie chroni tego, co samodzielnie podajesz przy logowaniu lub w formularzach.",
  ],
};
