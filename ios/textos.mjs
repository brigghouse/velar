// Textos de la app de iPhone en los cinco idiomas. `tools/build.mjs --ios` los convierte en
// `ios/Velar/Resources/textos.json`, que es lo que lee la app.
//
// Los nombres de ajustes y pantallas de iOS que aparecen aquí no están traducidos a mano:
// salen del propio iOS 26.2, recogidos en cada idioma con el flujo «Nombres de los ajustes de
// iOS» (`ios/VelarUITests/SettingsLabelsTests.swift`). Donde no se pudo recoger el nombre exacto
// de un interruptor, el texto lo describe con palabras propias y sin comillas, para no dar por
// literal un nombre que no se ha comprobado.

import ca from './textos/ca.mjs';
import de from './textos/de.mjs';
import nl from './textos/nl.mjs';
import sv from './textos/sv.mjs';
import pl from './textos/pl.mjs';
import cs from './textos/cs.mjs';
import ro from './textos/ro.mjs';
import tr from './textos/tr.mjs';
import uk from './textos/uk.mjs';
import ru from './textos/ru.mjs';
import ar from './textos/ar.mjs';
import hi from './textos/hi.mjs';
import idTexts from './textos/id.mjs';
import zh from './textos/zh.mjs';
import ja from './textos/ja.mjs';
import ko from './textos/ko.mjs';

export const GUIDE_GROUPS = Object.freeze(['safari', 'system', 'apps', 'account']);

export const GUIDES = Object.freeze([
  { id: 'crossSite', group: 'safari' },
  { id: 'hideIP', group: 'safari' },
  { id: 'fingerprint', group: 'safari' },
  { id: 'adMeasurement', group: 'safari' },
  { id: 'searchSuggestions', group: 'safari' },
  { id: 'searchEngine', group: 'safari' },
  { id: 'fraudWarning', group: 'safari' },
  { id: 'privateLock', group: 'safari' },
  { id: 'appTracking', group: 'system' },
  { id: 'appleAds', group: 'system' },
  { id: 'analytics', group: 'system' },
  { id: 'mailPrivacy', group: 'system' },
  { id: 'wifiAddress', group: 'system' },
  { id: 'locationApps', group: 'apps' },
  { id: 'appPermissions', group: 'apps' },
  { id: 'localNetwork', group: 'apps' },
  { id: 'safetyCheck', group: 'account' },
  { id: 'passcode', group: 'account' },
  { id: 'advancedData', group: 'account' },
]);

const es = {
  ui: {
    tabPlan: 'Plan',
    heroTitle: 'Tu navegador cuenta más de lo que crees',
    heroText: 'Velar bloquea rastreadores en Safari y te guía por los ajustes de privacidad del iPhone. Gratis, de código abierto y sin enviar ningún dato.',
    enableTitle: 'Activa Velar en Safari',
    openSettings: 'Abrir Ajustes',
    featuresTitle: 'Qué hace en Safari',
    limitsTitle: 'De qué no te protege Velar',
    noServers: 'Velar no tiene servidores, cuentas ni analítica. Esta app no se conecta a internet.',
    deviceTitle: 'Ajustes del iPhone',
    deviceFooter: 'iOS no deja que ninguna app lea ni cambie estos ajustes. Márcalos tú cuando los hayas revisado: la marca se guarda solo en este iPhone. Los nombres son los de iOS 26 y pueden variar un poco en otras versiones.',
    planError: 'No se ha podido cargar el plan.',
    progress: '{done} de {total} hechos',
    done: 'Hecho',
    pending: 'Pendiente',
    planStored: 'Las marcas se guardan solo en este iPhone.',
  },
  enableSteps: [
    'Abre esta app una vez y luego ve a Ajustes, Apps, Safari.',
    'Toca Extensiones y activa los dos elementos: «Velar» y «Velar: revisor de privacidad».',
    'En Safari, toca el botón de la barra de direcciones y abre Velar.',
    'Pulsa «Arreglar todo lo recomendado». Safari aplicará el bloqueo por su cuenta.',
    'Cierra Safari del todo y vuelve a abrirlo una vez, para que empiece el bloqueo desde el arranque.',
  ],
  safariFeatures: [
    'Bloquea rastreadores, servidores de anuncios y webs con malware o suplantación.',
    'Opcional: fuerza HTTPS, quita avisos de cookies y widgets sociales, envía la señal «no vendas mis datos» y limpia las etiquetas de seguimiento de los enlaces.',
    'Te enseña qué datos de tu iPhone puede leer cualquier web.',
    'Puedes poner en pausa cualquier web que deje de funcionar.',
  ],
  groups: { safari: 'Safari', system: 'Sistema', apps: 'Apps', account: 'Cuenta y dispositivo' },
  guides: {
    crossSite: { title: 'Impedir seguimiento entre sitios', path: 'Ajustes, Apps, Safari', why: 'Evita que la misma empresa te reconozca en webs distintas. Debe estar activado.' },
    hideIP: { title: 'Ocultar dirección IP', path: 'Ajustes, Apps, Safari, Ocultar dirección IP', why: 'Elige ocultarla a los rastreadores: los rastreadores conocidos dejan de ver tu dirección IP.' },
    fingerprint: { title: 'Protección avanzada antirrastreo y de huella digital', path: 'Ajustes, Apps, Safari, Avanzado', why: 'Elige la opción que cubre toda la navegación. Por defecto solo actúa en la navegación privada.' },
    adMeasurement: { title: 'Análisis publicitario que protege la privacidad', path: 'Ajustes, Apps, Safari, Avanzado', why: 'Desactívalo para que Safari no informe a los anunciantes de si un anuncio funcionó.' },
    searchSuggestions: { title: 'Sugerencias del buscador', path: 'Ajustes, Apps, Safari', why: 'Desactívalas para que lo que tecleas no se envíe letra a letra al buscador.' },
    searchEngine: { title: 'Buscador', path: 'Ajustes, Apps, Safari, Buscador', why: 'Elige uno que no te perfile, como DuckDuckGo. Puedes poner otro distinto para la navegación privada.' },
    fraudWarning: { title: 'Aviso de sitio web fraudulento', path: 'Ajustes, Apps, Safari', why: 'Déjalo activado. Te avisa antes de entrar en una web de suplantación.' },
    privateLock: { title: 'Requerir el código para desbloquear la navegación privada', path: 'Ajustes, Apps, Safari', why: 'Actívalo para que nadie vea tus pestañas privadas si coge tu iPhone. En iPhone con Face ID el ajuste nombra Face ID en lugar del código.' },
    appTracking: { title: 'Que las apps no puedan pedir rastrearte', path: 'Ajustes, Privacidad y seguridad, Rastreo', why: 'Desactiva el interruptor general de esa pantalla y todas las apps recibirán un «no» sin preguntarte.' },
    appleAds: { title: 'Anuncios personalizados de Apple', path: 'Ajustes, Privacidad y seguridad, Publicidad de Apple', why: 'Desactívalos para que Apple no use tus datos para elegir anuncios.' },
    analytics: { title: 'Análisis y mejoras', path: 'Ajustes, Privacidad y seguridad, Análisis y mejoras', why: 'Desactiva el envío de datos de uso del iPhone y de Siri.' },
    mailPrivacy: { title: 'Privacidad en Mail', path: 'Ajustes, Apps, Mail', why: 'Activa la protección de la privacidad para que quien te escribe no sepa cuándo abres un correo ni desde dónde.' },
    wifiAddress: { title: 'Dirección wifi privada', path: 'Ajustes, Wi-Fi, la «i» de tu red', why: 'Deja activada la dirección privada para que las redes no reconozcan tu iPhone por su dirección de fábrica.' },
    locationApps: { title: 'Ubicación por app', path: 'Ajustes, Privacidad y seguridad, Localización', why: 'En cada app, deja el acceso solo mientras la usas o nunca, y quita la ubicación exacta donde no haga falta.' },
    appPermissions: { title: 'Fotos, Contactos, Micrófono y Cámara', path: 'Ajustes, Privacidad y seguridad', why: 'Repasa cada permiso y quita el acceso a las apps que no lo necesiten. En Fotos, da acceso solo a las fotos que elijas.' },
    localNetwork: { title: 'Red local y Bluetooth', path: 'Ajustes, Privacidad y seguridad', why: 'Con estos permisos una app puede ver qué otros aparatos hay en tu casa. Quítalos si la app no los necesita.' },
    safetyCheck: { title: 'Comprobación de seguridad', path: 'Ajustes, Privacidad y seguridad, Comprobación de seguridad', why: 'Revisa con quién compartes ubicación, fotos y accesos, y córtalo de una vez si hace falta.' },
    passcode: { title: 'Código de seis cifras o más', path: 'Ajustes, apartado del código', why: 'El código protege todo lo demás si pierdes el iPhone. Activa también la protección en caso de robo del dispositivo.' },
    advancedData: { title: 'Cifrado de extremo a extremo en iCloud', path: 'Ajustes, tu nombre, iCloud', why: 'Activa la protección de datos avanzada para cifrar de extremo a extremo tus copias, fotos y notas. Guarda bien la clave de recuperación: Apple no podrá ayudarte si la pierdes.' },
  },
  limits: [
    'No oculta tu dirección IP a las webs que visitas. Para eso hace falta una VPN de confianza o Tor.',
    'No te hace anónimo frente a alguien que te vigile de forma dirigida.',
    'Solo actúa en Safari. No ve ni bloquea lo que hacen otras apps.',
    'No protege lo que tú mismo entregas al iniciar sesión o rellenar formularios.',
  ],
};

const en = {
  ui: {
    tabPlan: 'Plan',
    heroTitle: 'Your browser says more about you than you think',
    heroText: 'Velar blocks trackers in Safari and walks you through the iPhone privacy settings. Free, open source and sends no data anywhere.',
    enableTitle: 'Turn Velar on in Safari',
    openSettings: 'Open Settings',
    featuresTitle: 'What it does in Safari',
    limitsTitle: 'What Velar does not protect you from',
    noServers: 'Velar has no servers, accounts or analytics. This app does not connect to the internet.',
    deviceTitle: 'iPhone settings',
    deviceFooter: 'iOS does not let any app read or change these settings. Tick them yourself once reviewed: the tick is stored only on this iPhone. Names are those of iOS 26 and may vary slightly in other versions.',
    planError: 'The plan could not be loaded.',
    progress: '{done} of {total} done',
    done: 'Done',
    pending: 'Pending',
    planStored: 'Ticks are stored only on this iPhone.',
  },
  enableSteps: [
    'Open this app once, then go to Settings, Apps, Safari.',
    'Tap Extensions and turn on both entries: “Velar” and “Velar: privacy checkup”.',
    'In Safari, tap the address bar button and open Velar.',
    'Tap “Fix everything recommended”. Safari applies the blocking by itself.',
    'Close Safari completely and open it again once, so blocking starts from launch.',
  ],
  safariFeatures: [
    'Blocks trackers, ad servers and malware or phishing sites.',
    'Optional: forces HTTPS, removes cookie notices and social widgets, sends the “do not sell my data” signal and strips tracking tags from links.',
    'Shows you which facts about your iPhone any website can read.',
    'You can pause any site that stops working.',
  ],
  groups: { safari: 'Safari', system: 'System', apps: 'Apps', account: 'Account and device' },
  guides: {
    crossSite: { title: 'Prevent Cross-Site Tracking', path: 'Settings, Apps, Safari', why: 'Stops the same company recognising you across different sites. It should be on.' },
    hideIP: { title: 'Hide IP Address', path: 'Settings, Apps, Safari, Hide IP Address', why: 'Choose to hide it from trackers: known trackers stop seeing your IP address.' },
    fingerprint: { title: 'Advanced Tracking and Fingerprinting Protection', path: 'Settings, Apps, Safari, Advanced', why: 'Choose the option that covers all browsing. By default it only acts in Private Browsing.' },
    adMeasurement: { title: 'Privacy Preserving Ad Measurement', path: 'Settings, Apps, Safari, Advanced', why: 'Turn it off so Safari does not tell advertisers whether an ad worked.' },
    searchSuggestions: { title: 'Search Engine Suggestions', path: 'Settings, Apps, Safari', why: 'Turn them off so what you type is not sent letter by letter to the search engine.' },
    searchEngine: { title: 'Search Engine', path: 'Settings, Apps, Safari, Search Engine', why: 'Pick one that does not profile you, such as DuckDuckGo. You can set a different one for Private Browsing.' },
    fraudWarning: { title: 'Fraudulent Website Warning', path: 'Settings, Apps, Safari', why: 'Leave it on. It warns you before you open a phishing site.' },
    privateLock: { title: 'Require Passcode to Unlock Private Browsing', path: 'Settings, Apps, Safari', why: 'Turn it on so nobody sees your private tabs if they pick up your iPhone. On iPhones with Face ID the setting names Face ID instead of the passcode.' },
    appTracking: { title: 'Stop apps asking to track you', path: 'Settings, Privacy & Security, Tracking', why: 'Turn off the main switch on that screen and every app gets a “no” without asking you.' },
    appleAds: { title: 'Personalised ads from Apple', path: 'Settings, Privacy & Security, Apple Advertising', why: 'Turn them off so Apple does not use your data to choose ads.' },
    analytics: { title: 'Analytics & Improvements', path: 'Settings, Privacy & Security, Analytics & Improvements', why: 'Turn off sharing iPhone and Siri usage data.' },
    mailPrivacy: { title: 'Privacy in Mail', path: 'Settings, Apps, Mail', why: 'Turn on privacy protection so senders cannot tell when you open an email or from where.' },
    wifiAddress: { title: 'Private Wi-Fi address', path: 'Settings, Wi-Fi, the “i” next to your network', why: 'Keep the private address on so networks cannot recognise your iPhone by its factory address.' },
    locationApps: { title: 'Location per app', path: 'Settings, Privacy & Security, Location Services', why: 'For each app, allow access only while you use it or never, and turn off precise location where it is not needed.' },
    appPermissions: { title: 'Photos, Contacts, Microphone and Camera', path: 'Settings, Privacy & Security', why: 'Go through each permission and remove access from apps that do not need it. For Photos, give access only to the photos you choose.' },
    localNetwork: { title: 'Local Network and Bluetooth', path: 'Settings, Privacy & Security', why: 'With these permissions an app can see which other devices are in your home. Remove them if the app does not need them.' },
    safetyCheck: { title: 'Safety Check', path: 'Settings, Privacy & Security, Safety Check', why: 'Review who you share location, photos and access with, and cut it all at once if needed.' },
    passcode: { title: 'Passcode of six digits or more', path: 'Settings, the passcode section', why: 'The passcode protects everything else if you lose your iPhone. Turn on stolen device protection too.' },
    advancedData: { title: 'End to end encryption in iCloud', path: 'Settings, your name, iCloud', why: 'Turn on advanced data protection to encrypt your backups, photos and notes end to end. Keep the recovery key safe: Apple cannot help if you lose it.' },
  },
  limits: [
    'It does not hide your IP address from the sites you visit. That needs a trustworthy VPN or Tor.',
    'It does not make you anonymous to someone targeting you.',
    'It only acts in Safari. It cannot see or block what other apps do.',
    'It does not protect what you hand over yourself when you sign in or fill in forms.',
  ],
};

const fr = {
  ui: {
    tabPlan: 'Plan',
    heroTitle: 'Votre navigateur en dit plus que vous ne le pensez',
    heroText: 'Velar bloque les traqueurs dans Safari et vous guide dans les réglages de confidentialité de l’iPhone. Gratuit, open source et sans envoyer aucune donnée.',
    enableTitle: 'Activez Velar dans Safari',
    openSettings: 'Ouvrir Réglages',
    featuresTitle: 'Ce qu’il fait dans Safari',
    limitsTitle: 'Ce dont Velar ne vous protège pas',
    noServers: 'Velar n’a ni serveurs, ni comptes, ni mesure d’audience. Cette app ne se connecte pas à Internet.',
    deviceTitle: 'Réglages de l’iPhone',
    deviceFooter: 'iOS ne laisse aucune app lire ni modifier ces réglages. Cochez-les vous-même après vérification : la coche est enregistrée uniquement sur cet iPhone. Les noms sont ceux d’iOS 26 et peuvent varier un peu selon la version.',
    planError: 'Le plan n’a pas pu être chargé.',
    progress: '{done} faits sur {total}',
    done: 'Fait',
    pending: 'À faire',
    planStored: 'Les coches sont enregistrées uniquement sur cet iPhone.',
  },
  enableSteps: [
    'Ouvrez cette app une fois, puis allez dans Réglages, Apps, Safari.',
    'Touchez Extensions et activez les deux éléments : « Velar » et « Velar : bilan de confidentialité ».',
    'Dans Safari, touchez le bouton de la barre d’adresse et ouvrez Velar.',
    'Touchez « Corriger tout ce qui est recommandé ». Safari applique le blocage tout seul.',
    'Fermez complètement Safari puis rouvrez-le une fois, pour que le blocage agisse dès le lancement.',
  ],
  safariFeatures: [
    'Bloque les traqueurs, les serveurs de publicité et les sites de logiciels malveillants ou d’hameçonnage.',
    'Facultatif : force HTTPS, retire les bandeaux de cookies et les widgets sociaux, envoie le signal « ne vendez pas mes données » et nettoie les marqueurs de suivi des liens.',
    'Montre quelles données de votre iPhone n’importe quel site peut lire.',
    'Vous pouvez mettre en pause tout site qui ne fonctionne plus.',
  ],
  groups: { safari: 'Safari', system: 'Système', apps: 'Apps', account: 'Compte et appareil' },
  guides: {
    crossSite: { title: 'Empêcher le suivi intersite', path: 'Réglages, Apps, Safari', why: 'Empêche la même entreprise de vous reconnaître sur des sites différents. Il doit être activé.' },
    hideIP: { title: 'Masquer l’IP', path: 'Réglages, Apps, Safari, Masquer l’IP', why: 'Choisissez de la masquer aux traqueurs : les traqueurs connus ne voient plus votre adresse IP.' },
    fingerprint: { title: 'Protection avancée contre le suivi et le vol des empreintes numériques', path: 'Réglages, Apps, Safari, Avancé', why: 'Choisissez l’option qui couvre toute la navigation. Par défaut, elle n’agit qu’en navigation privée.' },
    adMeasurement: { title: 'Protection de la confidentialité lors des mesures publicitaires', path: 'Réglages, Apps, Safari, Avancé', why: 'Désactivez-la pour que Safari n’indique pas aux annonceurs si une publicité a fonctionné.' },
    searchSuggestions: { title: 'Suggestions moteur de rech.', path: 'Réglages, Apps, Safari', why: 'Désactivez-les pour que ce que vous tapez ne soit pas envoyé lettre par lettre au moteur de recherche.' },
    searchEngine: { title: 'Moteur de recherche', path: 'Réglages, Apps, Safari, Moteur de recherche', why: 'Choisissez-en un qui ne vous profile pas, comme DuckDuckGo. Vous pouvez en définir un autre pour la navigation privée.' },
    fraudWarning: { title: 'Alerte si site web frauduleux', path: 'Réglages, Apps, Safari', why: 'Laissez-la activée. Elle vous avertit avant d’ouvrir un site d’hameçonnage.' },
    privateLock: { title: 'Exiger l’utilisation du code pour déverrouiller la navigation privée', path: 'Réglages, Apps, Safari', why: 'Activez-le pour que personne ne voie vos onglets privés en prenant votre iPhone. Sur les iPhone avec Face ID, le réglage mentionne Face ID au lieu du code.' },
    appTracking: { title: 'Empêcher les apps de demander à vous suivre', path: 'Réglages, Confidentialité et sécurité, Suivi', why: 'Désactivez l’interrupteur général de cet écran et toutes les apps recevront un « non » sans vous le demander.' },
    appleAds: { title: 'Publicités personnalisées d’Apple', path: 'Réglages, Confidentialité et sécurité, Publicité Apple', why: 'Désactivez-les pour qu’Apple n’utilise pas vos données pour choisir les publicités.' },
    analytics: { title: 'Analyse et améliorations', path: 'Réglages, Confidentialité et sécurité, Analyse et améliorations', why: 'Désactivez l’envoi des données d’utilisation de l’iPhone et de Siri.' },
    mailPrivacy: { title: 'Confidentialité dans Mail', path: 'Réglages, Apps, Mail', why: 'Activez la protection de la confidentialité pour que l’expéditeur ne sache ni quand ni d’où vous ouvrez un message.' },
    wifiAddress: { title: 'Adresse Wi-Fi privée', path: 'Réglages, Wi-Fi, le « i » à côté de votre réseau', why: 'Laissez l’adresse privée activée pour que les réseaux ne reconnaissent pas votre iPhone à son adresse d’usine.' },
    locationApps: { title: 'Position par app', path: 'Réglages, Confidentialité et sécurité, Service de localisation', why: 'Pour chaque app, autorisez l’accès seulement pendant son utilisation ou jamais, et désactivez la position exacte là où elle est inutile.' },
    appPermissions: { title: 'Photos, Contacts, Micro et Caméra', path: 'Réglages, Confidentialité et sécurité', why: 'Passez chaque autorisation en revue et retirez l’accès aux apps qui n’en ont pas besoin. Pour Photos, ne donnez accès qu’aux photos que vous choisissez.' },
    localNetwork: { title: 'Réseau local et Bluetooth', path: 'Réglages, Confidentialité et sécurité', why: 'Avec ces autorisations, une app peut voir quels autres appareils se trouvent chez vous. Retirez-les si l’app n’en a pas besoin.' },
    safetyCheck: { title: 'Contrôle de sécurité', path: 'Réglages, Confidentialité et sécurité, Contrôle de sécurité', why: 'Vérifiez avec qui vous partagez position, photos et accès, et coupez tout d’un coup si nécessaire.' },
    passcode: { title: 'Code de six chiffres ou plus', path: 'Réglages, section du code', why: 'Le code protège tout le reste si vous perdez votre iPhone. Activez aussi la protection en cas de vol de l’appareil.' },
    advancedData: { title: 'Chiffrement de bout en bout dans iCloud', path: 'Réglages, votre nom, iCloud', why: 'Activez la protection avancée des données pour chiffrer de bout en bout vos sauvegardes, photos et notes. Conservez bien la clé de secours : Apple ne pourra pas vous aider si vous la perdez.' },
  },
  limits: [
    'Il ne masque pas votre adresse IP aux sites que vous visitez. Pour cela, il faut un VPN de confiance ou Tor.',
    'Il ne vous rend pas anonyme face à quelqu’un qui vous cible.',
    'Il n’agit que dans Safari. Il ne voit ni ne bloque ce que font les autres apps.',
    'Il ne protège pas ce que vous donnez vous-même en vous connectant ou en remplissant des formulaires.',
  ],
};

const it = {
  ui: {
    tabPlan: 'Piano',
    heroTitle: 'Il tuo browser racconta più di quanto credi',
    heroText: 'Velar blocca i tracker in Safari e ti guida tra le impostazioni di privacy dell’iPhone. Gratuito, open source e senza inviare alcun dato.',
    enableTitle: 'Attiva Velar in Safari',
    openSettings: 'Apri Impostazioni',
    featuresTitle: 'Che cosa fa in Safari',
    limitsTitle: 'Da che cosa Velar non ti protegge',
    noServers: 'Velar non ha server, account né statistiche. Questa app non si collega a internet.',
    deviceTitle: 'Impostazioni dell’iPhone',
    deviceFooter: 'iOS non permette a nessuna app di leggere o cambiare queste impostazioni. Spuntale tu dopo averle controllate: la spunta resta solo su questo iPhone. I nomi sono quelli di iOS 26 e possono cambiare un po’ in altre versioni.',
    planError: 'Non è stato possibile caricare il piano.',
    progress: '{done} fatti su {total}',
    done: 'Fatto',
    pending: 'Da fare',
    planStored: 'Le spunte sono salvate solo su questo iPhone.',
  },
  enableSteps: [
    'Apri questa app una volta, poi vai in Impostazioni, App, Safari.',
    'Tocca Estensioni e attiva entrambe le voci: «Velar» e «Velar: controllo della privacy».',
    'In Safari, tocca il pulsante nella barra degli indirizzi e apri Velar.',
    'Tocca «Sistema tutto ciò che è consigliato». Safari applica il blocco da solo.',
    'Chiudi del tutto Safari e riaprilo una volta, così il blocco parte fin dall’avvio.',
  ],
  safariFeatures: [
    'Blocca tracker, server pubblicitari e siti con malware o phishing.',
    'Facoltativo: forza HTTPS, toglie avvisi dei cookie e widget dei social, invia il segnale «non vendere i miei dati» e ripulisce i link dalle etichette di tracciamento.',
    'Ti mostra quali dati del tuo iPhone può leggere qualsiasi sito.',
    'Puoi mettere in pausa qualsiasi sito che smette di funzionare.',
  ],
  groups: { safari: 'Safari', system: 'Sistema', apps: 'App', account: 'Account e dispositivo' },
  guides: {
    crossSite: { title: 'Blocca tracciamento cross-site', path: 'Impostazioni, App, Safari', why: 'Impedisce alla stessa azienda di riconoscerti su siti diversi. Deve essere attivo.' },
    hideIP: { title: 'Nascondi indirizzo IP', path: 'Impostazioni, App, Safari, Nascondi indirizzo IP', why: 'Scegli di nasconderlo ai tracker: i tracker noti smettono di vedere il tuo indirizzo IP.' },
    fingerprint: { title: 'Protezione avanzata per tracciamento e fingerprinting', path: 'Impostazioni, App, Safari, Avanzate', why: 'Scegli l’opzione che copre tutta la navigazione. Di default agisce solo nella navigazione privata.' },
    adMeasurement: { title: 'Misurazione pubblicità che tutela la privacy', path: 'Impostazioni, App, Safari, Avanzate', why: 'Disattivala perché Safari non dica agli inserzionisti se un annuncio ha funzionato.' },
    searchSuggestions: { title: 'Suggerimenti motore di ricerca', path: 'Impostazioni, App, Safari', why: 'Disattivali perché ciò che scrivi non venga inviato lettera per lettera al motore di ricerca.' },
    searchEngine: { title: 'Motore di ricerca', path: 'Impostazioni, App, Safari, Motore di ricerca', why: 'Scegline uno che non ti profila, come DuckDuckGo. Puoi impostarne uno diverso per la navigazione privata.' },
    fraudWarning: { title: 'Avviso siti web fraudolenti', path: 'Impostazioni, App, Safari', why: 'Lascialo attivo. Ti avvisa prima di aprire un sito di phishing.' },
    privateLock: { title: 'Richiedi il codice per sbloccare la navigazione privata', path: 'Impostazioni, App, Safari', why: 'Attivalo perché nessuno veda i tuoi pannelli privati prendendo il tuo iPhone. Sugli iPhone con Face ID l’impostazione nomina Face ID al posto del codice.' },
    appTracking: { title: 'Impedisci alle app di chiederti il tracciamento', path: 'Impostazioni, Privacy e sicurezza, Tracciamento', why: 'Disattiva l’interruttore generale di quella schermata e tutte le app riceveranno un «no» senza chiedertelo.' },
    appleAds: { title: 'Annunci personalizzati di Apple', path: 'Impostazioni, Privacy e sicurezza, Pubblicità Apple', why: 'Disattivali perché Apple non usi i tuoi dati per scegliere gli annunci.' },
    analytics: { title: 'Analisi e miglioramenti', path: 'Impostazioni, Privacy e sicurezza, Analisi e miglioramenti', why: 'Disattiva l’invio dei dati di utilizzo dell’iPhone e di Siri.' },
    mailPrivacy: { title: 'Privacy in Mail', path: 'Impostazioni, App, Mail', why: 'Attiva la protezione della privacy perché chi ti scrive non sappia quando apri un’email né da dove.' },
    wifiAddress: { title: 'Indirizzo Wi-Fi privato', path: 'Impostazioni, Wi-Fi, la «i» accanto alla tua rete', why: 'Lascia attivo l’indirizzo privato perché le reti non riconoscano il tuo iPhone dall’indirizzo di fabbrica.' },
    locationApps: { title: 'Posizione per app', path: 'Impostazioni, Privacy e sicurezza, Localizzazione', why: 'Per ogni app, consenti l’accesso solo mentre la usi o mai, e disattiva la posizione esatta dove non serve.' },
    appPermissions: { title: 'Foto, Contatti, Microfono e Fotocamera', path: 'Impostazioni, Privacy e sicurezza', why: 'Ripassa ogni permesso e togli l’accesso alle app che non ne hanno bisogno. Per Foto, dai accesso solo alle foto che scegli.' },
    localNetwork: { title: 'Rete locale e Bluetooth', path: 'Impostazioni, Privacy e sicurezza', why: 'Con questi permessi un’app può vedere quali altri dispositivi ci sono in casa tua. Toglili se l’app non ne ha bisogno.' },
    safetyCheck: { title: 'Controllo di sicurezza', path: 'Impostazioni, Privacy e sicurezza, Controllo di sicurezza', why: 'Controlla con chi condividi posizione, foto e accessi, e interrompi tutto in una volta se serve.' },
    passcode: { title: 'Codice di sei cifre o più', path: 'Impostazioni, sezione del codice', why: 'Il codice protegge tutto il resto se perdi l’iPhone. Attiva anche la protezione in caso di furto del dispositivo.' },
    advancedData: { title: 'Crittografia end-to-end in iCloud', path: 'Impostazioni, il tuo nome, iCloud', why: 'Attiva la protezione avanzata dei dati per cifrare end-to-end backup, foto e note. Conserva bene la chiave di recupero: Apple non potrà aiutarti se la perdi.' },
  },
  limits: [
    'Non nasconde il tuo indirizzo IP ai siti che visiti. Per questo serve una VPN affidabile o Tor.',
    'Non ti rende anonimo di fronte a qualcuno che ti sorveglia in modo mirato.',
    'Agisce solo in Safari. Non vede né blocca ciò che fanno le altre app.',
    'Non protegge ciò che consegni tu stesso quando accedi o compili moduli.',
  ],
};

const pt = {
  ui: {
    tabPlan: 'Plano',
    heroTitle: 'O seu navegador conta mais do que você imagina',
    heroText: 'O Velar bloqueia rastreadores no Safari e guia você pelos ajustes de privacidade do iPhone. Gratuito, de código aberto e sem enviar nenhum dado.',
    enableTitle: 'Ative o Velar no Safari',
    openSettings: 'Abrir Ajustes',
    featuresTitle: 'O que ele faz no Safari',
    limitsTitle: 'Do que o Velar não protege você',
    noServers: 'O Velar não tem servidores, contas nem análise de uso. Este app não se conecta à internet.',
    deviceTitle: 'Ajustes do iPhone',
    deviceFooter: 'O iOS não deixa nenhum app ler nem mudar estes ajustes. Marque você mesmo depois de revisar: a marca fica guardada só neste iPhone. Os nomes são os do iOS 26 e podem variar um pouco em outras versões.',
    planError: 'Não foi possível carregar o plano.',
    progress: '{done} de {total} feitos',
    done: 'Feito',
    pending: 'Pendente',
    planStored: 'As marcas ficam guardadas só neste iPhone.',
  },
  enableSteps: [
    'Abra este app uma vez e depois vá em Ajustes, Apps, Safari.',
    'Toque em Extensões e ative os dois itens: «Velar» e «Velar: revisão de privacidade».',
    'No Safari, toque no botão da barra de endereços e abra o Velar.',
    'Toque em «Corrigir tudo o que é recomendado». O Safari aplica o bloqueio por conta própria.',
    'Feche o Safari por completo e abra-o de novo uma vez, para que o bloqueio comece desde o arranque.',
  ],
  safariFeatures: [
    'Bloqueia rastreadores, servidores de anúncios e sites com malware ou phishing.',
    'Opcional: força HTTPS, remove avisos de cookies e widgets de redes sociais, envia o sinal «não vendam meus dados» e limpa as etiquetas de rastreamento dos links.',
    'Mostra quais dados do seu iPhone qualquer site pode ler.',
    'Você pode pausar qualquer site que pare de funcionar.',
  ],
  groups: { safari: 'Safari', system: 'Sistema', apps: 'Apps', account: 'Conta e aparelho' },
  guides: {
    crossSite: { title: 'Impedir Rastreamento', path: 'Ajustes, Apps, Safari', why: 'Evita que a mesma empresa reconheça você em sites diferentes. Deve ficar ativado.' },
    hideIP: { title: 'Ocultar Endereço IP', path: 'Ajustes, Apps, Safari, Ocultar Endereço IP', why: 'Escolha ocultá-lo dos rastreadores: os rastreadores conhecidos deixam de ver o seu endereço IP.' },
    fingerprint: { title: 'Proteção Avançada Contra Rastreamento e Criação de Impressões Digitais', path: 'Ajustes, Apps, Safari, Avançado', why: 'Escolha a opção que cobre toda a navegação. Por padrão ela só atua na navegação privada.' },
    adMeasurement: { title: 'Medição de Anúncios com Preservação de Privacidade', path: 'Ajustes, Apps, Safari, Avançado', why: 'Desative para que o Safari não informe aos anunciantes se um anúncio funcionou.' },
    searchSuggestions: { title: 'Sugestões do Buscador', path: 'Ajustes, Apps, Safari', why: 'Desative para que o que você digita não seja enviado letra por letra ao buscador.' },
    searchEngine: { title: 'Buscador', path: 'Ajustes, Apps, Safari, Buscador', why: 'Escolha um que não trace o seu perfil, como o DuckDuckGo. Dá para definir outro para a navegação privada.' },
    fraudWarning: { title: 'Aviso de Site Fraudulento', path: 'Ajustes, Apps, Safari', why: 'Deixe ativado. Ele avisa antes de você abrir um site de phishing.' },
    privateLock: { title: 'Exigir Código para Desbloquear a Navegação Privada', path: 'Ajustes, Apps, Safari', why: 'Ative para que ninguém veja as suas abas privadas ao pegar o seu iPhone. Em iPhones com Face ID, o ajuste cita o Face ID em vez do código.' },
    appTracking: { title: 'Impedir que os apps peçam para rastrear você', path: 'Ajustes, Privacidade e Segurança, Rastreamento', why: 'Desative a chave geral dessa tela e todos os apps receberão um «não» sem perguntar a você.' },
    appleAds: { title: 'Anúncios personalizados da Apple', path: 'Ajustes, Privacidade e Segurança, Publicidade da Apple', why: 'Desative para que a Apple não use os seus dados para escolher anúncios.' },
    analytics: { title: 'Análise e Melhorias', path: 'Ajustes, Privacidade e Segurança, Análise e Melhorias', why: 'Desative o envio de dados de uso do iPhone e da Siri.' },
    mailPrivacy: { title: 'Privacidade no Mail', path: 'Ajustes, Apps, Mail', why: 'Ative a proteção de privacidade para que quem escreve não saiba quando você abre um e-mail nem de onde.' },
    wifiAddress: { title: 'Endereço Wi-Fi privado', path: 'Ajustes, Wi-Fi, o «i» ao lado da sua rede', why: 'Deixe o endereço privado ativado para que as redes não reconheçam o seu iPhone pelo endereço de fábrica.' },
    locationApps: { title: 'Localização por app', path: 'Ajustes, Privacidade e Segurança, Serviços de Localização', why: 'Em cada app, permita o acesso só durante o uso ou nunca, e desative a localização precisa onde não for necessária.' },
    appPermissions: { title: 'Fotos, Contatos, Microfone e Câmera', path: 'Ajustes, Privacidade e Segurança', why: 'Repasse cada permissão e remova o acesso dos apps que não precisam. Em Fotos, dê acesso só às fotos que você escolher.' },
    localNetwork: { title: 'Rede Local e Bluetooth', path: 'Ajustes, Privacidade e Segurança', why: 'Com essas permissões um app pode ver quais outros aparelhos há na sua casa. Remova se o app não precisar.' },
    safetyCheck: { title: 'Verificação de Segurança', path: 'Ajustes, Privacidade e Segurança, Verificação de Segurança', why: 'Revise com quem você compartilha localização, fotos e acessos, e corte tudo de uma vez se for preciso.' },
    passcode: { title: 'Código de seis dígitos ou mais', path: 'Ajustes, seção do código', why: 'O código protege todo o resto se você perder o iPhone. Ative também a proteção em caso de roubo do aparelho.' },
    advancedData: { title: 'Criptografia de ponta a ponta no iCloud', path: 'Ajustes, seu nome, iCloud', why: 'Ative a proteção avançada de dados para criptografar de ponta a ponta os seus backups, fotos e notas. Guarde bem a chave de recuperação: a Apple não poderá ajudar se você a perder.' },
  },
  limits: [
    'Não esconde o seu endereço IP dos sites que você visita. Para isso é preciso uma VPN de confiança ou o Tor.',
    'Não torna você anônimo diante de alguém que vigia você de forma dirigida.',
    'Só atua no Safari. Não vê nem bloqueia o que outros apps fazem.',
    'Não protege o que você mesmo entrega ao entrar em uma conta ou preencher formulários.',
  ],
};

// Euskera y gallego no están: iOS no tiene esos idiomas, así que la app usa el siguiente del iPhone.
export const TEXTS = Object.freeze({
  es, en, fr, it, pt, ca, de, nl, sv, pl, cs, ro, tr, uk, ru, ar, hi, id: idTexts, zh, ja, ko,
});
