export default {
  ui: {
    tabPlan: "计划",
    heroTitle: "您的浏览器透露的信息比您想象的多",
    heroText: "Velar 在 Safari 中拦截跟踪器，并带您逐一查看 iPhone 的隐私设置。免费、开源，不向任何地方发送数据。",
    enableTitle: "在 Safari 中开启 Velar",
    openSettings: "打开设置",
    featuresTitle: "它在 Safari 中做什么",
    limitsTitle: "Velar 无法为您防范的情况",
    noServers: "Velar 没有服务器、账户或分析统计。本 App 不连接互联网。",
    deviceTitle: "iPhone 设置",
    deviceFooter: "iOS 不允许任何 App 读取或更改这些设置。请在查看后自行勾选：勾选记录只保存在这台 iPhone 上。名称以 iOS 26 为准，在其他版本中可能略有不同。",
    planError: "无法加载计划。",
    progress: "已完成 {done} 项，共 {total} 项",
    done: "已完成",
    pending: "待完成",
  },
  enableSteps: [
    "打开一次本 App，然后前往设置、App、Safari浏览器。",
    "轻点扩展，开启 Velar。",
    "在 Safari 中，轻点地址栏按钮并打开 Velar。",
    "轻点“修复所有推荐项”。Safari 会自行应用拦截。",
  ],
  safariFeatures: [
    "拦截跟踪器、广告服务器以及恶意软件或网络钓鱼网站。",
    "可选：强制使用 HTTPS，移除 Cookie 提示和社交媒体小组件，发送“请勿出售我的数据”信号，并去除链接中的跟踪标记。",
    "向您展示任何网站都能读取到哪些关于您 iPhone 的信息。",
    "任何无法正常使用的网站，您都可以对其暂停。",
  ],
  groups: {
    safari: "Safari",
    system: "系统",
    apps: "App",
    account: "账户和设备",
  },
  guides: {
    crossSite: {
      title: "防止跨站跟踪",
      path: "设置、App、Safari浏览器",
      why: "阻止同一家公司在不同网站上认出您。应保持开启。",
    },
    hideIP: {
      title: "隐藏IP地址",
      path: "设置、App、Safari浏览器、隐藏IP地址",
      why: "选择对跟踪器隐藏：已知的跟踪器将无法再看到您的 IP 地址。",
    },
    fingerprint: {
      title: "高级跟踪和指纹记录保护",
      path: "设置、App、Safari浏览器、高级",
      why: "选择覆盖所有浏览的选项。默认情况下它只在无痕浏览中起作用。",
    },
    adMeasurement: {
      title: "隐私保护广告监测",
      path: "设置、App、Safari浏览器、高级",
      why: "将其关闭，这样 Safari 就不会告诉广告商某条广告是否奏效。",
    },
    searchSuggestions: {
      title: "搜索引擎建议",
      path: "设置、App、Safari浏览器",
      why: "将其关闭，这样您输入的内容就不会逐字发送给搜索引擎。",
    },
    searchEngine: {
      title: "搜索引擎",
      path: "设置、App、Safari浏览器、搜索引擎",
      why: "选择一个不为您建立画像的搜索引擎，例如 DuckDuckGo。您可以为无痕浏览设置另一个。",
    },
    fraudWarning: {
      title: "欺骗性网站警告",
      path: "设置、App、Safari浏览器",
      why: "保持开启。它会在您打开网络钓鱼网站之前发出警告。",
    },
    privateLock: {
      title: "需要密码解锁无痕浏览",
      path: "设置、App、Safari浏览器",
      why: "将其开启，这样别人拿起您的 iPhone 时就看不到您的无痕标签页。在配备面容 ID 的 iPhone 上，该设置的名称中写的是面容 ID，而不是密码。",
    },
    appTracking: {
      title: "阻止 App 请求跟踪您",
      path: "设置、隐私与安全性、跟踪",
      why: "关闭该页面上的总开关，每个 App 都会直接得到“拒绝”，不会再询问您。",
    },
    appleAds: {
      title: "Apple 的个性化广告",
      path: "设置、隐私与安全性、Apple广告",
      why: "将其关闭，这样 Apple 就不会用您的数据来挑选广告。",
    },
    analytics: {
      title: "分析与改进",
      path: "设置、隐私与安全性、分析与改进",
      why: "关闭 iPhone 和 Siri 使用数据的共享。",
    },
    mailPrivacy: {
      title: "邮件中的隐私保护",
      path: "设置、App、邮件",
      why: "开启隐私保护，让发件人无法得知您何时、何地打开了邮件。",
    },
    wifiAddress: {
      title: "私有无线局域网地址",
      path: "设置、无线局域网、您所在网络旁的“i”",
      why: "保持私有地址开启，让网络无法通过出厂地址认出您的 iPhone。",
    },
    locationApps: {
      title: "各 App 的位置权限",
      path: "设置、隐私与安全性、定位服务",
      why: "对每个 App，仅允许在使用期间访问或永不允许，并在不需要的地方关闭精确位置。",
    },
    appPermissions: {
      title: "照片、通讯录、麦克风和相机",
      path: "设置、隐私与安全性",
      why: "逐一检查每项权限，撤销不需要它的 App 的访问权限。对于照片，只授权访问您选定的照片。",
    },
    localNetwork: {
      title: "本地网络和蓝牙",
      path: "设置、隐私与安全性",
      why: "有了这些权限，App 可以看到您家中有哪些其他设备。如果 App 不需要，请撤销。",
    },
    safetyCheck: {
      title: "安全检查",
      path: "设置、隐私与安全性、安全检查",
      why: "查看您与谁共享位置、照片和访问权限，必要时一次性全部切断。",
    },
    passcode: {
      title: "六位或更长的密码",
      path: "设置、密码部分",
      why: "如果您的 iPhone 丢失，密码保护着其他一切。同时请开启针对设备被盗的保护功能。",
    },
    advancedData: {
      title: "iCloud 中的端到端加密",
      path: "设置、您的姓名、iCloud",
      why: "开启高级数据保护，对您的备份、照片和备忘录进行端到端加密。请妥善保管恢复密钥：一旦丢失，Apple 无法帮您。",
    },
  },
  limits: [
    "Velar 不会向您访问的网站隐藏您的 IP 地址。这需要可信赖的 VPN 或 Tor。",
    "Velar 无法让您在针对您的人面前保持匿名。",
    "Velar 只在 Safari 中起作用。它无法看到或拦截其他 App 的行为。",
    "Velar 无法保护您在登录或填写表单时自己交出的信息。",
  ],
};
