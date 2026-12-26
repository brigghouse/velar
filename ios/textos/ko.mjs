export default {
  ui: {
    tabPlan: "계획",
    heroTitle: "브라우저는 생각보다 많은 것을 알려 주고 있어요",
    heroText: "Velar는 Safari에서 추적기를 차단하고 iPhone의 개인정보 보호 설정을 차근차근 안내해요. 무료 오픈 소스이며 어디에도 데이터를 보내지 않아요.",
    enableTitle: "Safari에서 Velar 켜기",
    openSettings: "설정 열기",
    featuresTitle: "Safari에서 하는 일",
    limitsTitle: "Velar가 보호해 주지 않는 것",
    noServers: "Velar에는 서버도, 계정도, 사용 분석도 없어요. 이 앱은 인터넷에 연결하지 않아요.",
    deviceTitle: "iPhone 설정",
    deviceFooter: "iOS는 어떤 앱도 이 설정을 읽거나 바꾸지 못하게 해요. 확인한 뒤에 직접 체크하세요. 체크 표시는 이 iPhone에만 저장돼요. 이름은 iOS 26 기준이며 다른 버전에서는 조금 다를 수 있어요.",
    planError: "계획을 불러올 수 없었어요.",
    progress: "{total}개 중 {done}개 완료",
    done: "완료",
    pending: "남음",
  },
  enableSteps: [
    "이 앱을 한 번 연 다음 설정, 앱, Safari로 이동하세요.",
    "확장 프로그램을 탭하고 Velar를 켜세요.",
    "Safari에서 주소 막대의 버튼을 탭하고 Velar를 여세요.",
    "‘권장 항목 모두 수정’을 탭하세요. 차단은 Safari가 알아서 적용해요.",
  ],
  safariFeatures: [
    "추적기, 광고 서버, 악성 코드나 피싱 사이트를 차단해요.",
    "선택 사항: HTTPS를 강제하고, 쿠키 알림과 소셜 미디어 위젯을 없애고, ‘내 데이터를 판매하지 마세요’ 신호를 보내고, 링크에서 추적 태그를 제거해요.",
    "어떤 웹사이트든 읽을 수 있는 내 iPhone 정보를 보여 줘요.",
    "제대로 작동하지 않는 사이트는 어디든 일시 중지할 수 있어요.",
  ],
  groups: {
    safari: "Safari",
    system: "시스템",
    apps: "앱",
    account: "계정 및 기기",
  },
  guides: {
    crossSite: {
      title: "크로스 사이트 추적 방지",
      path: "설정, 앱, Safari",
      why: "같은 회사가 여러 사이트에서 여러분을 알아보지 못하게 해요. 켜져 있어야 해요.",
    },
    hideIP: {
      title: "IP 주소 가리기",
      path: "설정, 앱, Safari, IP 주소 가리기",
      why: "추적기로부터 숨기도록 선택하세요. 알려진 추적기는 더 이상 여러분의 IP 주소를 볼 수 없어요.",
    },
    fingerprint: {
      title: "고급 추적 및 핑거프린팅 방지",
      path: "설정, 앱, Safari, 고급",
      why: "모든 브라우징에 적용되는 옵션을 선택하세요. 기본값에서는 개인정보 보호 브라우징에서만 작동해요.",
    },
    adMeasurement: {
      title: "개인정보 보호 광고 측정",
      path: "설정, 앱, Safari, 고급",
      why: "이 설정을 끄면 Safari가 광고 효과가 있었는지를 광고주에게 알리지 않아요.",
    },
    searchSuggestions: {
      title: "검색 엔진 제안",
      path: "설정, 앱, Safari",
      why: "이 설정을 끄면 입력하는 내용이 한 글자씩 검색 엔진으로 전송되지 않아요.",
    },
    searchEngine: {
      title: "검색 엔진",
      path: "설정, 앱, Safari, 검색 엔진",
      why: "DuckDuckGo처럼 프로필을 만들지 않는 검색 엔진을 고르세요. 개인정보 보호 브라우징에는 다른 검색 엔진을 설정할 수 있어요.",
    },
    fraudWarning: {
      title: "위조된 웹사이트 경고",
      path: "설정, 앱, Safari",
      why: "켜 둔 채로 두세요. 피싱 사이트를 열기 전에 경고해 줘요.",
    },
    privateLock: {
      title: "개인정보 보호 브라우징 잠금 해제 시 암호 요구",
      path: "설정, 앱, Safari",
      why: "이 설정을 켜면 누군가 내 iPhone을 집어 들어도 개인정보 보호 탭을 볼 수 없어요. Face ID가 있는 iPhone에서는 설정 이름에 암호 대신 Face ID가 표시돼요.",
    },
    appTracking: {
      title: "앱의 추적 요청 막기",
      path: "설정, 개인정보 보호 및 보안, 추적",
      why: "그 화면의 전체 스위치를 끄면 모든 앱이 여러분에게 묻지 않고 ‘아니요’라는 답을 받아요.",
    },
    appleAds: {
      title: "Apple의 맞춤형 광고",
      path: "설정, 개인정보 보호 및 보안, Apple 광고",
      why: "끄면 Apple이 광고를 고르는 데 여러분의 데이터를 사용하지 않아요.",
    },
    analytics: {
      title: "분석 및 향상",
      path: "설정, 개인정보 보호 및 보안, 분석 및 향상",
      why: "iPhone 및 Siri 사용 데이터 공유를 끄세요.",
    },
    mailPrivacy: {
      title: "Mail의 개인정보 보호",
      path: "설정, 앱, Mail",
      why: "개인정보 보호 기능을 켜면 보낸 사람이 여러분이 언제 어디서 이메일을 열었는지 알 수 없어요.",
    },
    wifiAddress: {
      title: "비공개 Wi-Fi 주소",
      path: "설정, Wi-Fi, 내 네트워크 옆의 ‘i’",
      why: "비공개 주소를 켜 두면 네트워크가 공장 출하 주소로 내 iPhone을 알아볼 수 없어요.",
    },
    locationApps: {
      title: "앱별 위치",
      path: "설정, 개인정보 보호 및 보안, 위치 서비스",
      why: "앱마다 사용하는 동안에만 접근을 허용하거나 아예 허용하지 말고, 필요 없는 곳에서는 정확한 위치를 끄세요.",
    },
    appPermissions: {
      title: "사진, 연락처, 마이크 및 카메라",
      path: "설정, 개인정보 보호 및 보안",
      why: "권한을 하나씩 살펴보고 필요 없는 앱의 접근 권한을 없애세요. 사진은 직접 고른 사진에만 접근하도록 허용하세요.",
    },
    localNetwork: {
      title: "로컬 네트워크 및 Bluetooth",
      path: "설정, 개인정보 보호 및 보안",
      why: "이 권한이 있으면 앱이 집에 있는 다른 기기를 볼 수 있어요. 앱에 필요하지 않다면 권한을 없애세요.",
    },
    safetyCheck: {
      title: "안전 점검",
      path: "설정, 개인정보 보호 및 보안, 안전 점검",
      why: "위치, 사진, 접근 권한을 누구와 공유하는지 확인하고, 필요하면 한 번에 모두 끊으세요.",
    },
    passcode: {
      title: "6자리 이상의 암호",
      path: "설정, 암호 항목",
      why: "iPhone을 잃어버리면 암호가 다른 모든 것을 지켜 줘요. 기기 도난에 대비한 보호 기능도 켜세요.",
    },
    advancedData: {
      title: "iCloud의 종단간 암호화",
      path: "설정, 사용자 이름, iCloud",
      why: "고급 데이터 보호를 켜면 백업, 사진, 메모가 종단간 암호화돼요. 복구 키를 안전하게 보관하세요. 잃어버리면 Apple도 도와줄 수 없어요.",
    },
  },
  limits: [
    "방문하는 사이트에 IP 주소를 숨겨 주지는 않아요. 그러려면 믿을 수 있는 VPN이나 Tor가 필요해요.",
    "여러분을 노리는 사람에게까지 익명으로 만들어 주지는 않아요.",
    "Safari에서만 작동해요. 다른 앱이 하는 일은 볼 수도, 차단할 수도 없어요.",
    "로그인하거나 양식을 작성할 때 직접 건네는 정보는 보호해 주지 않아요.",
  ],
};
