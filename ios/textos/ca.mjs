export default {
  ui: {
    tabPlan: "Pla",
    heroTitle: "El teu navegador explica més coses de les que et penses",
    heroText: "Velar bloqueja rastrejadors al Safari i et guia per la configuració de privadesa de l’iPhone. Gratuït, de codi obert i no envia cap dada enlloc.",
    enableTitle: "Activa Velar al Safari",
    openSettings: "Obrir Configuració",
    featuresTitle: "Què fa al Safari",
    limitsTitle: "De què no et protegeix Velar",
    noServers: "Velar no té servidors, comptes ni analítica. Aquesta app no es connecta a internet.",
    deviceTitle: "Configuració de l’iPhone",
    deviceFooter: "iOS no deixa que cap app llegeixi ni canviï aquests paràmetres. Marca’ls tu quan els hagis revisat: la marca es desa només en aquest iPhone. Els noms són els d’iOS 26 i poden variar una mica en altres versions.",
    planError: "No s’ha pogut carregar el pla.",
    progress: "{done} de {total} fets",
    done: "Fet",
    pending: "Pendent",
  },
  enableSteps: [
    "Obre aquesta app una vegada i després ves a Configuració, Apps, Safari.",
    "Toca Extensions i activa Velar.",
    "Al Safari, toca el botó de la barra d’adreces i obre Velar.",
    "Toca «Arreglar tot el recomanat». El Safari aplica el bloqueig pel seu compte.",
  ],
  safariFeatures: [
    "Bloqueja rastrejadors, servidors d’anuncis i webs amb programari maliciós o suplantació.",
    "Opcional: força HTTPS, treu els avisos de galetes i els ginys de xarxes socials, envia el senyal «no venguis les meves dades» i treu les etiquetes de seguiment dels enllaços.",
    "T’ensenya quines dades del teu iPhone pot llegir qualsevol web.",
    "Pots posar en pausa qualsevol web que deixi de funcionar.",
  ],
  groups: {
    safari: "Safari",
    system: "Sistema",
    apps: "Apps",
    account: "Compte i dispositiu",
  },
  guides: {
    crossSite: {
      title: "Impedeix el seguiment entre llocs web",
      path: "Configuració, Apps, Safari",
      why: "Evita que la mateixa empresa et reconegui en webs diferents. Ha d’estar activat.",
    },
    hideIP: {
      title: "Oculta l’adreça IP",
      path: "Configuració, Apps, Safari, Oculta l’adreça IP",
      why: "Tria amagar-la als rastrejadors: els rastrejadors coneguts deixen de veure la teva adreça IP.",
    },
    fingerprint: {
      title: "Protecció avançada de l’empremta digital i contra el seguiment",
      path: "Configuració, Apps, Safari, Avançat",
      why: "Tria l’opció que cobreix tota la navegació. Per defecte només actua a la navegació privada.",
    },
    adMeasurement: {
      title: "Anàlisi de publicitat que preserva la privacitat",
      path: "Configuració, Apps, Safari, Avançat",
      why: "Desactiva-ho perquè el Safari no digui als anunciants si un anunci ha funcionat.",
    },
    searchSuggestions: {
      title: "Suggeriments del cercador",
      path: "Configuració, Apps, Safari",
      why: "Desactiva’ls perquè el que escrius no s’enviï lletra a lletra al cercador.",
    },
    searchEngine: {
      title: "Cercador",
      path: "Configuració, Apps, Safari, Cercador",
      why: "Tria’n un que no et perfili, com DuckDuckGo. Pots posar-ne un de diferent per a la navegació privada.",
    },
    fraudWarning: {
      title: "Avís de lloc web fraudulent",
      path: "Configuració, Apps, Safari",
      why: "Deixa-ho activat. T’avisa abans d’obrir una web de suplantació.",
    },
    privateLock: {
      title: "Demana el codi per desbloquejar la navegació privada",
      path: "Configuració, Apps, Safari",
      why: "Activa-ho perquè ningú vegi les teves pestanyes privades si agafa el teu iPhone. Als iPhone amb Face ID el paràmetre anomena Face ID en lloc del codi.",
    },
    appTracking: {
      title: "Que les apps no puguin demanar rastrejar-te",
      path: "Configuració, Privacitat i seguretat, Rastreig",
      why: "Desactiva l’interruptor principal d’aquella pantalla i totes les apps rebran un «no» sense preguntar-te.",
    },
    appleAds: {
      title: "Anuncis personalitzats d’Apple",
      path: "Configuració, Privacitat i seguretat, Publicitat d’Apple",
      why: "Desactiva’ls perquè Apple no faci servir les teves dades per triar anuncis.",
    },
    analytics: {
      title: "Anàlisi i millores",
      path: "Configuració, Privacitat i seguretat, Anàlisi i millores",
      why: "Desactiva l’enviament de dades d’ús de l’iPhone i de Siri.",
    },
    mailPrivacy: {
      title: "Privadesa a Mail",
      path: "Configuració, Apps, Mail",
      why: "Activa la protecció de la privadesa perquè els remitents no puguin saber quan obres un correu ni des d’on.",
    },
    wifiAddress: {
      title: "Adreça Wi-Fi privada",
      path: "Configuració, Wi-Fi, la «i» del costat de la teva xarxa",
      why: "Deixa activada l’adreça privada perquè les xarxes no puguin reconèixer el teu iPhone per la seva adreça de fàbrica.",
    },
    locationApps: {
      title: "Ubicació per app",
      path: "Configuració, Privacitat i seguretat, Localització",
      why: "Per a cada app, permet l’accés només mentre la fas servir o mai, i desactiva la ubicació precisa on no calgui.",
    },
    appPermissions: {
      title: "Fotos, Contactes, Micròfon i Càmera",
      path: "Configuració, Privacitat i seguretat",
      why: "Repassa cada permís i treu l’accés a les apps que no el necessitin. A Fotos, dona accés només a les fotos que triïs.",
    },
    localNetwork: {
      title: "Xarxa local i Bluetooth",
      path: "Configuració, Privacitat i seguretat",
      why: "Amb aquests permisos una app pot veure quins altres aparells hi ha a casa teva. Treu-los si l’app no els necessita.",
    },
    safetyCheck: {
      title: "Comprovació de seguretat",
      path: "Configuració, Privacitat i seguretat, Comprovació de seguretat",
      why: "Revisa amb qui comparteixes la ubicació, les fotos i els accessos, i talla-ho tot de cop si cal.",
    },
    passcode: {
      title: "Codi de sis xifres o més",
      path: "Configuració, l’apartat del codi",
      why: "El codi protegeix tota la resta si perds l’iPhone. Activa també la protecció en cas de robatori del dispositiu.",
    },
    advancedData: {
      title: "Xifratge d’extrem a extrem a iCloud",
      path: "Configuració, el teu nom, iCloud",
      why: "Activa la protecció de dades avançada per xifrar d’extrem a extrem les còpies de seguretat, les fotos i les notes. Guarda bé la clau de recuperació: Apple no et pot ajudar si la perds.",
    },
  },
  limits: [
    "No amaga la teva adreça IP a les webs que visites. Per a això cal una VPN de confiança o Tor.",
    "No et fa anònim davant d’algú que et vigili de manera dirigida.",
    "Només actua al Safari. No pot veure ni bloquejar el que fan les altres apps.",
    "No protegeix allò que tu mateix lliures quan inicies la sessió o omples formularis.",
  ],
};
