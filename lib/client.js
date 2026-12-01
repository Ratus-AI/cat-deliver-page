// 浏览器侧：匿名设备 id + 埋点。不上传证件、不传个人信息。
import { withBasePath } from "./base-path.js";

const CID_KEY = "mhz-client-id";

export function getClientId() {
  if (typeof window === "undefined") return "";
  try {
    let id = window.localStorage.getItem(CID_KEY);
    if (!id) {
      id = (crypto.randomUUID?.() || `c${Date.now()}${Math.random().toString(36).slice(2)}`).slice(0, 64);
      window.localStorage.setItem(CID_KEY, id);
    }
    return id;
  } catch {
    return "";
  }
}

/** 埋点：失败静默，绝不阻断交互 */
export function track(kind, { city, species, payload } = {}) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ events: [{ kind, city, species, payload, clientId: getClientId() }] });
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(withBasePath("/api/events"), new Blob([body], { type: "application/json" }));
      return;
    }
    fetch(withBasePath("/api/events"), { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(
      () => {}
    );
  } catch {
    /* 离线或隐私模式：忽略 */
  }
}
