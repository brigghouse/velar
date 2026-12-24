// «Qué ve una web de ti»: lee en este mismo navegador los datos que cualquier
// página puede leer sin pedir permiso. Nada de lo que se muestra sale del equipo:
// no se guarda, no se envía y la conexión de prueba de WebRTC no usa ningún servidor.

const FONTS = [
  'Arial', 'Arial Black', 'Bahnschrift', 'Calibri', 'Cambria', 'Candara', 'Comic Sans MS', 'Consolas',
  'Constantia', 'Corbel', 'Courier New', 'Franklin Gothic Medium', 'Gabriola', 'Georgia', 'Helvetica',
  'Helvetica Neue', 'Impact', 'Lucida Console', 'Menlo', 'Monaco', 'Palatino', 'Segoe UI', 'Tahoma',
  'Times New Roman', 'Trebuchet MS', 'Verdana', 'Ubuntu', 'DejaVu Sans', 'Liberation Sans', 'Noto Sans',
  'Roboto', 'San Francisco', 'Futura', 'Gill Sans', 'Optima', 'Avenir', 'Didot', 'Baskerville',
];

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function safe(read, fallback = null) {
  try {
    const value = read();
    return value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
}

function detectFonts() {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;
  const sample = 'mmmmmmmmmmlli10OQ';
  const width = (family) => {
    context.font = `72px ${family}`;
    return context.measureText(sample).width;
  };
  const bases = ['monospace', 'serif', 'sans-serif'];
  const baseWidths = bases.map(width);
  return FONTS.filter((font) => bases.some((base, index) => width(`"${font}", ${base}`) !== baseWidths[index]));
}

async function canvasFingerprint() {
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 60;
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.textBaseline = 'top';
  context.font = '16px Arial';
  context.fillStyle = '#f60';
  context.fillRect(100, 5, 80, 30);
  context.fillStyle = '#069';
  context.fillText('Velar, huella 1.0 \u00f1\u00e7', 4, 10);
  context.fillStyle = 'rgba(102, 204, 0, 0.7)';
  context.fillText('Velar, huella 1.0 \u00f1\u00e7', 6, 14);
  return (await sha256Hex(canvas.toDataURL())).slice(0, 16);
}

function gpuRenderer() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) return null;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  return typeof renderer === 'string' ? renderer : null;
}

// Prueba local de WebRTC: sin servidores, solo mira qué direcciones propone el navegador.
function webrtcAddresses() {
  return new Promise((resolve) => {
    if (typeof RTCPeerConnection !== 'function') {
      resolve({ supported: false, addresses: [] });
      return;
    }
    const found = new Set();
    let peer;
    const finish = () => {
      try {
        peer.close();
      } catch {
        // Ya estaba cerrada.
      }
      resolve({ supported: true, addresses: [...found] });
    };
    try {
      peer = new RTCPeerConnection({ iceServers: [] });
      peer.createDataChannel('velar');
      peer.onicecandidate = (event) => {
        if (!event.candidate) {
          finish();
          return;
        }
        const address = event.candidate.address || event.candidate.candidate.split(' ')[4];
        if (address) found.add(address);
      };
      peer.createOffer().then((offer) => peer.setLocalDescription(offer)).catch(finish);
      setTimeout(finish, 1500);
    } catch {
      resolve({ supported: false, addresses: [] });
    }
  });
}

export function classifyAddresses(addresses) {
  const raw = addresses.filter((address) => !address.endsWith('.local'));
  if (addresses.length === 0) return 'none';
  return raw.length > 0 ? 'exposed' : 'masked';
}

async function mediaDevices() {
  if (!navigator.mediaDevices?.enumerateDevices) return null;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const count = (kind) => devices.filter((device) => device.kind === kind).length;
    return { cameras: count('videoinput'), microphones: count('audioinput'), speakers: count('audiooutput') };
  } catch {
    return null;
  }
}

async function battery() {
  if (typeof navigator.getBattery !== 'function') return null;
  try {
    const status = await navigator.getBattery();
    return { level: Math.round(status.level * 100), charging: status.charging };
  } catch {
    return null;
  }
}

// Devuelve una lista de señales: { id, value, level }.
// level: 'high' identifica mucho, 'medium' ayuda a identificar, 'low' apenas, 'good' te protege.
export async function collectExposure() {
  const signals = [];
  const add = (id, value, level) => {
    if (value === null || value === undefined || value === '') return;
    signals.push({ id, value: String(value), level });
  };
  const zone = safe(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  const fonts = safe(detectFonts);
  const rtc = await webrtcAddresses();
  const rtcState = classifyAddresses(rtc.addresses);
  const media = await mediaDevices();
  const power = await battery();
  const gpc = safe(() => navigator.globalPrivacyControl);

  add('userAgent', safe(() => navigator.userAgent), 'medium');
  add('languages', safe(() => navigator.languages.join(', ')), 'medium');
  add('timezone', zone, 'medium');
  add('screen', safe(() => `${screen.width} \u00d7 ${screen.height}, ${window.devicePixelRatio}x, ${screen.colorDepth} bits`), 'medium');
  add('hardware', safe(() => [
    navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} CPU` : null,
    navigator.deviceMemory ? `${navigator.deviceMemory} GB` : null,
    `touch ${navigator.maxTouchPoints ?? 0}`,
  ].filter(Boolean).join(', ')), 'medium');
  add('gpu', safe(gpuRenderer), 'high');
  add('canvas', await canvasFingerprint().catch(() => null), 'high');
  if (fonts) add('fonts', `${fonts.length} / ${FONTS.length}: ${fonts.slice(0, 8).join(', ')}${fonts.length > 8 ? '\u2026' : ''}`, 'high');
  if (rtc.supported) {
    add('webrtc', rtcState === 'exposed' ? rtc.addresses.filter((a) => !a.endsWith('.local')).join(', ') : rtcState, rtcState === 'exposed' ? 'high' : 'good');
  }
  if (media) add('media', `${media.cameras} / ${media.microphones} / ${media.speakers}`, 'low');
  if (power) add('battery', `${power.level} %${power.charging ? ' +' : ''}`, 'low');
  add('connection', safe(() => navigator.connection?.effectiveType), 'low');
  add('gpc', gpc === true ? 'on' : 'off', gpc === true ? 'good' : 'medium');
  add('cookies', safe(() => (navigator.cookieEnabled ? 'on' : 'off')), 'low');
  return signals;
}

export function summarizeExposure(signals) {
  return {
    total: signals.length,
    high: signals.filter((signal) => signal.level === 'high').length,
    good: signals.filter((signal) => signal.level === 'good').length,
  };
}
