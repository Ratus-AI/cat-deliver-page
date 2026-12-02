"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { evaluate } from "@/lib/check";
import { saveFromCheck, readTrips } from "@/lib/store";
import { track, getClientId } from "@/lib/client";
import { CATEGORY_FILTER_CITIES } from "@/lib/cities";
import {
  CatFace,
  Paw,
  Check,
  ChevronDown,
  ChevronRight,
  External,
  Sparkle,
  Info,
} from "@/components/icons";

// 同一标签会话内「开始自查」只记一次，避免刷新/返回重复计数
const STARTED_KEY = "mhz-check-started";
const RESULT_KEY = "mhz-check-resulted";

const STATUS_OPTIONS = [
  { key: "pregnant", label: "怀孕" },
  { key: "lactating", label: "哺乳期" },
  { key: "postpartum7", label: "分娩后7天内" },
  { key: "under15w", label: "托运时不超过15周龄" },
  { key: "sick", label: "生病或明显不适" },
  { key: "heat", label: "发情中" },
  { key: "surgery", label: "术后恢复期" },
];

const CAT_BREEDS = [
  "中华田园猫",
  "英国短毛猫",
  "美国短毛猫",
  "布偶猫",
  "异国短毛猫（加菲）",
  "波斯猫",
  "暹罗猫",
  "缅因猫",
  "其他 / 混种",
  "品种不确定",
];
const DOG_BREEDS = [
  "中华田园犬",
  "金毛寻回犬",
  "拉布拉多",
  "泰迪 / 贵宾",
  "边牧",
  "柯基",
  "柴犬",
  "比熊",
  "其他 / 混种",
  "品种不确定",
];
const SHORT_NOSE_CATS = ["异国短毛猫（加菲）", "波斯猫"];
const SHORT_NOSE_DOGS = ["巴哥", "斗牛犬", "西施犬"];

export default function CheckPage() {
  const router = useRouter();
  // 步骤写进 URL（?step=3）。从「查这条规则的出处」跳到资料页后按浏览器返回，
  // 才能回到结果那一步，而不是被打回第一步。
  // 先固定 1，挂载后再读 URL——直接读 window 会导致 SSR/客户端首帧不一致（React #418）
  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);
  const [checkedItems, setCheckedItems] = useState([]);
  const [pet, setPet] = useState({
    species: "cat",
    breed: "",
    name: "",
    birthDate: "",
    weightKg: "",
    shoulderCm: "",
    bodyLengthCm: "",
    states: [],
    confirmedNone: false,
    unknownState: false,
    rabiesDate: "",
  });
  const [trip, setTrip] = useState({
    date: "",
    city: "上海",
    district: "",
    mode: "together",
    petCount: "1",
    trainNo: "",
    hasPermit: "no",
    purpose: "transport",
  });
  const [loaded, setLoaded] = useState(false);
  const [reusedFrom, setReusedFrom] = useState(null);
  // 「开始自查」只在真的动手填之后记一次。
  // 之前是挂载即上报，结果刷新一次页面、从资料页返回、直接开结果页都会 +1，
  // 等于把页面浏览量当成了开始数，漏斗转化率被严重高估。
  // 用 sessionStorage 去重，同一个标签会话内不会重复计数。
  useEffect(() => {
    const engaged =
      pet.breed !== "" ||
      pet.states.length > 0 ||
      pet.confirmedNone ||
      pet.unknownState ||
      trip.date !== "" ||
      trip.district !== "";
    if (!engaged) return;
    try {
      if (window.sessionStorage.getItem(STARTED_KEY)) return;
      window.sessionStorage.setItem(STARTED_KEY, "1");
    } catch {}
    getClientId();
    track("check_start", { city: trip.city, species: pet.species });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pet.breed, pet.states.length, pet.confirmedNone, pet.unknownState, trip.date, trip.district]);

  // 草稿留在本机；?from=<行程id> 时用那趟的档案预填（返程复用，日期留空重填）
  useEffect(() => {
    const from = new URLSearchParams(window.location.search).get("from");
    if (from) {
      const prev = readTrips().find((t) => String(t.id) === from);
      if (prev) {
        setPet((p) => ({
          ...p,
          name: prev.petName || p.name,
          species: prev.species || p.species,
          breed: prev.breed || p.breed,
        }));
        setTrip((t) => ({
          ...t,
          city: prev.city || t.city,
          district: prev.district || t.district,
          mode: prev.mode || t.mode,
          petCount: prev.petCount ? String(prev.petCount) : t.petCount,
          date: "",
        }));
        setReusedFrom(prev);
        // 复用是「新的一次自查」，清掉会话标记，好让它被正常计数
        try {
          window.sessionStorage.removeItem(STARTED_KEY);
          window.sessionStorage.removeItem(RESULT_KEY);
        } catch {}
        setLoaded(true);
        return;
      }
    }
    try {
      const raw = localStorage.getItem("mhz-check-draft");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.pet) setPet((p) => ({ ...p, ...d.pet }));
        if (d.trip) setTrip((t) => ({ ...t, ...d.trip }));
        if (Array.isArray(d.checkedItems)) setCheckedItems(d.checkedItems);
      }
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("mhz-check-draft", JSON.stringify({ pet, trip, checkedItems }));
    } catch {}
  }, [pet, trip, checkedItems, loaded]);

  // 从 URL 恢复步骤（浏览器返回时用）
  useEffect(() => {
    const s = Number(new URLSearchParams(window.location.search).get("step"));
    if (s === 2 || s === 3) setStep(s);
  }, []);

  // 步骤同步到 URL，只 replace 不新增历史，避免返回键要按很多次
  useEffect(() => {
    const url = new URL(window.location.href);
    if (step === 1) url.searchParams.delete("step");
    else url.searchParams.set("step", String(step));
    window.history.replaceState(null, "", url);
  }, [step]);

  const breeds = pet.species === "cat" ? CAT_BREEDS : DOG_BREEDS;
  const shortNose =
    pet.species === "cat" ? SHORT_NOSE_CATS.includes(pet.breed) : SHORT_NOSE_DOGS.includes(pet.breed);

  const petForEval = useMemo(
    () => ({
      ...pet,
      // unknownState 是独立 checkbox，规则引擎只认 states，必须合并进去
      states: [...pet.states, ...(pet.unknownState ? ["unknown"] : [])],
      breed: ["品种不确定", "其他 / 混种"].includes(pet.breed) ? "unknown" : pet.breed,
      shortNose: shortNose ? "yes" : "no",
      health: pet.states.includes("sick") ? "unwell" : "well",
      protectedWild: "no",
    }),
    [pet, shortNose]
  );

  const result = useMemo(() => evaluate(petForEval, trip), [petForEval, trip]);

  // 飞书 #7：先把「宠物本身就不能托运」的情况当场拦下，别让用户填完两步才知道。
  // 只看 pet.* 规则，trip 相关信息还没填，不在这里判定。
  const petBlocks = useMemo(
    () => result.blocks.filter((f) => String(f.ruleKey || "").startsWith("pet.")),
    [result]
  );
  const hasPetBlock = petBlocks.length > 0;

  // 结论只上报一次：进到第二步（说明确实拿到了结论）时记一条，
  // 否则每次改输入都会重复上报，漏斗会虚高。
  const reportedRef = useRef(false);
  useEffect(() => {
    if (step !== 3 || reportedRef.current) return;
    reportedRef.current = true;
    // 没有本会话的「开始」就不可能是真结论：直接打开 ?step=3 不算。
    // 一次自查只记一条结论：刷新结果页不再重复计数。
    let started = false;
    let resulted = false;
    try {
      started = window.sessionStorage.getItem(STARTED_KEY) === "1";
      resulted = window.sessionStorage.getItem(RESULT_KEY) === "1";
    } catch {}
    if (!started || resulted) return;
    try {
      window.sessionStorage.setItem(RESULT_KEY, "1");
    } catch {}
    track("check_result", {
      city: trip.city,
      species: pet.species,
      payload: {
        blocks: result.blocks.map((f) => ({ ruleKey: f.ruleKey, level: f.level })),
        warns: result.warns.map((f) => ({ ruleKey: f.ruleKey, level: f.level })),
        pendings: result.pendings.map((f) => ({ ruleKey: f.ruleKey, level: f.level })),
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const canAdvance =
    pet.breed !== "" &&
    (pet.confirmedNone || pet.states.length > 0 || pet.unknownState) &&
    !hasPetBlock;
  // 批注要求：出发日期、办证城市、饲养地必填，其余选填
  const missingRequired = [
    !trip.date && "预计出发日期",
    !trip.city && "办证城市",
    !trip.district.trim() && "饲养地所属区",
  ].filter(Boolean);
  const canSeeResult = missingRequired.length === 0;

  const toggleState = (key) =>
    setPet((p) => ({
      ...p,
      confirmedNone: false,
      states: p.states.includes(key) ? p.states.filter((s) => s !== key) : [...p.states, key],
    }));

  return (
    <section className="planner-section">
      <div className="section-heading">
        <div>
          <h1 className="page-title">
            出行自查<span className="pencil-dot">。</span>
          </h1>
          <p>先看看宠物的情况，再按你的行程整理准备事项。</p>
        </div>
        <Paw size={40} />
      </div>

      <div className="step-tabs short-step-tabs" aria-label="填写进度">
        <button
          type="button"
          className={`step-tab${step === 1 ? " current" : ""}${step > 1 ? " done" : ""}`}
          aria-current={step === 1 ? "step" : undefined}
          onClick={() => setStep(1)}
        >
          <span>1</span>宠物条件
        </button>
        <button
          type="button"
          className={`step-tab${step === 2 ? " current" : ""}${step > 2 ? " done" : ""}`}
          aria-current={step === 2 ? "step" : undefined}
          onClick={() => canAdvance && setStep(2)}
        >
          <span>2</span>行程与材料
        </button>
        <button
          type="button"
          className={`step-tab${step === 3 ? " current" : ""}`}
          aria-current={step === 3 ? "step" : undefined}
          onClick={() => step >= 3 && setStep(3)}
        >
          <span>3</span>自查结果
        </button>
      </div>

      <div className={`planner-layout${step === 3 ? " single" : ""}`}>
        {step === 1 ? (
          <form
            className="sketch-card form-card quick-plan-form"
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
          >
            <fieldset className="initial-status-check">
              <legend>请勾选您的宠物存在的状态，以下状态可能影响托运计划</legend>
              <p>符合哪项就勾哪项，可多选。年龄按预计托运日判断。</p>
              <div className="chip-group status-options">
                {STATUS_OPTIONS.map((o) => (
                  <label key={o.key} className="check-chip status-option">
                    <input
                      type="checkbox"
                      checked={pet.states.includes(o.key)}
                      onChange={() => toggleState(o.key)}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
              <div className="chip-group status-confirmations">
                <label className="check-chip">
                  <input
                    type="checkbox"
                    checked={pet.confirmedNone}
                    onChange={(e) =>
                      setPet((p) => ({ ...p, confirmedNone: e.target.checked, states: e.target.checked ? [] : p.states, unknownState: false }))
                    }
                  />
                  确认不存在以上状态
                </label>
                <label className="check-chip">
                  <input
                    type="checkbox"
                    checked={pet.unknownState}
                    onChange={(e) =>
                      setPet((p) => ({ ...p, unknownState: e.target.checked, confirmedNone: false }))
                    }
                  />
                  有些状态还不确定
                </label>
              </div>
              <div role="status" aria-live="polite" className="screening-status">
                {pet.confirmedNone && "已确认状态无异常，继续核对品种与体型。"}
                {pet.unknownState && "状态待定：只能按「需兽医确认」处理，不会给出适运结论。"}
              </div>
            </fieldset>

            <div className="pet-basics">
              <div className="pet-selector" aria-label="宠物种类">
                <button
                  type="button"
                  aria-pressed={pet.species === "cat"}
                  className={`pet-choice${pet.species === "cat" ? " selected" : ""}`}
                  onClick={() => setPet((p) => ({ ...p, species: "cat", breed: "" }))}
                >
                  <CatFace size={22} />
                  <span>小猫咪</span>
                  {pet.species === "cat" && <Check size={16} />}
                </button>
                <button
                  type="button"
                  aria-pressed={pet.species === "dog"}
                  className={`pet-choice${pet.species === "dog" ? " selected" : ""}`}
                  onClick={() => setPet((p) => ({ ...p, species: "dog", breed: "" }))}
                >
                  <Paw size={22} />
                  <span>小狗狗</span>
                  {pet.species === "dog" && <Check size={16} />}
                </button>
              </div>

              <label className="field">
                <span>
                  具体品种<i> *</i>
                </span>
                <span className="select-wrap">
                  <select
                    required
                    value={pet.breed}
                    onChange={(e) => setPet((p) => ({ ...p, breed: e.target.value }))}
                  >
                    <option value="">请选择</option>
                    {breeds.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>

              <details className="form-disclosure">
                <summary>
                  补充出生日期、体型和名字（选填）
                  <ChevronRight size={16} />
                </summary>
                <div className="form-grid">
                  <label className="field">
                    <span>宠物名字</span>
                    <input
                      placeholder="例如：糯米"
                      type="text"
                      value={pet.name}
                      onChange={(e) => setPet((p) => ({ ...p, name: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    <span>出生日期</span>
                    <input
                      type="date"
                      value={pet.birthDate}
                      onChange={(e) => setPet((p) => ({ ...p, birthDate: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    <span>狂犬接种日期</span>
                    <input
                      type="date"
                      value={pet.rabiesDate}
                      onChange={(e) => setPet((p) => ({ ...p, rabiesDate: e.target.value }))}
                    />
                  </label>
                </div>
                <div className="measurements">
                  <label className="field">
                    <span>体重 · kg</span>
                    <input
                      placeholder="还没量"
                      min="0.1"
                      step="0.1"
                      type="number"
                      value={pet.weightKg}
                      onChange={(e) => setPet((p) => ({ ...p, weightKg: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    <span>肩高 · cm</span>
                    <input
                      placeholder="还没量"
                      min="0.1"
                      step="0.1"
                      type="number"
                      value={pet.shoulderCm}
                      onChange={(e) => setPet((p) => ({ ...p, shoulderCm: e.target.value }))}
                    />
                  </label>
                  <label className="field">
                    <span>身长 · cm</span>
                    <input
                      placeholder="还没量"
                      min="0.1"
                      step="0.1"
                      type="number"
                      value={pet.bodyLengthCm}
                      onChange={(e) => setPet((p) => ({ ...p, bodyLengthCm: e.target.value }))}
                    />
                  </label>
                </div>
              </details>
            </div>

            {hasPetBlock && (
              <div className="early-risk clear-limit">
                <h3>
                  <Info size={18} />
                  这些情况不能托运（{petBlocks.length}）
                </h3>
                <ul className="finding-list">
                  {petBlocks.map((f) => (
                    <li className="finding-line red" key={f.ruleKey}>
                      <div className="finding-line-title">
                        <strong>{f.title}</strong>
                      </div>
                      <p>{f.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="form-actions">
              <span className="tiny-note">
                <Check size={14} />
                草稿自动留在这台设备
              </span>
              <button className="sketch-btn filled" type="submit" disabled={!canAdvance}>
                继续填写行程
                <ChevronRight size={16} />
              </button>
            </div>
            {!canAdvance && (
              <p className="required-hint">
                {hasPetBlock
                  ? "先按上面的拦截项处理，或把状态改回符合托运的情况"
                  : "请先选好品种，并勾选宠物状态（或确认不存在以上状态）"}
              </p>
            )}
          </form>
        ) : step === 2 ? (
          <form className="sketch-card form-card quick-plan-form" onSubmit={(e) => e.preventDefault()}>
            {reusedFrom && (
              <p className="paper-callout reuse-note">
                <Check size={16} />
                <span>
                  已带出「{reusedFrom.petName || "上次"}」的档案：{trip.city}
                  {trip.district ? ` / ${trip.district}` : ""}。状态与日期请按这次重新确认。
                </span>
              </p>
            )}
            <div className="form-grid">
              <label className="field">
                <span>
                  预计出发日期<i> *</i>
                </span>
                <input
                  type="date"
                  value={trip.date}
                  onChange={(e) => setTrip((t) => ({ ...t, date: e.target.value }))}
                />
              </label>
              <label className="field">
                <span>
                  办证城市<i> *</i>
                </span>
                <span className="select-wrap">
                  <select value={trip.city} onChange={(e) => setTrip((t) => ({ ...t, city: e.target.value }))}>
                    {CATEGORY_FILTER_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
              <label className="field">
                <span>
                  饲养地所属区<i> *</i>
                </span>
                <input
                  placeholder={trip.city === "上海" ? "例如：长宁区" : "例如：朝阳区"}
                  type="text"
                  value={trip.district}
                  onChange={(e) => setTrip((t) => ({ ...t, district: e.target.value }))}
                />
              </label>
            </div>

            <p className="field-help-line">
              车次是否支持宠物托运，请在 12306 手机端查询（带「宠」标识的车次才可以）。
            </p>

            <div className="form-row-single">
              <label className="field">
                <span>
                  出行方式<i> （选填）</i>
                </span>
                <span className="select-wrap">
                  <select
                    value={trip.mode}
                    onChange={(e) => setTrip((t) => ({ ...t, mode: e.target.value }))}
                  >
                    <option value="together">主人同行（每人每趟 ≤2 只）</option>
                    <option value="alone">爱宠单独行（每人每趟 ≤1 只）</option>
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
            </div>

            <div className="form-grid">
              <label className="field">
                <span>
                  本次宠物数量<i> （选填）</i>
                </span>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={trip.petCount}
                  onChange={(e) => setTrip((t) => ({ ...t, petCount: e.target.value }))}
                />
                <i className="field-hint">
                  一个人最多带 3 只：同行 2 只 + 托运 1 只。3 只要拆成两条线、两套证明；
                  再多就需要多位成人同行，证件也得一起办。
                </i>
              </label>
              <label className="field">
                <span>
                  用途<i> （选填）</i>
                </span>
                <span className="select-wrap">
                  <select
                    value={trip.purpose}
                    onChange={(e) => setTrip((t) => ({ ...t, purpose: e.target.value }))}
                  >
                    <option value="transport">普通运输（提前 3 天）</option>
                    <option value="exhibition">展览 / 演出 / 比赛（提前 15 天）</option>
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
              <label className="field">
                <span>
                  是否已有检疫证明<i> （选填）</i>
                </span>
                <span className="select-wrap">
                  <select
                    value={trip.hasPermit}
                    onChange={(e) => setTrip((t) => ({ ...t, hasPermit: e.target.value }))}
                  >
                    <option value="no">还没有</option>
                    <option value="yes">已有有效证明</option>
                  </select>
                  <ChevronDown size={16} />
                </span>
              </label>
            </div>

            <div className="form-actions">
              <button type="button" className="text-link" onClick={() => setStep(1)}>
                返回宠物条件
              </button>
              <button
                type="button"
                className="sketch-btn filled"
                disabled={!canSeeResult}
                onClick={() => canSeeResult && setStep(3)}
              >
                查看自查结果
                <ChevronRight size={16} />
              </button>
            </div>
            {!canSeeResult && (
              <p className="required-hint">还差：{missingRequired.join("、")}（这三项必填，其余选填）</p>
            )}
          </form>
        ) : (
          <div className="results-step">
            <div className="result-summary">
              <span className="circle-check">
                <Check size={24} />
              </span>
              <div>
                <h2>自查结果</h2>
                <p>按公开规则即时判定，不替代官方与兽医结论。</p>
              </div>
            </div>

          {result.blocks.length > 0 && (
            <div className="result-block">
              <strong>先解决这些拦截项（{result.blocks.length}）</strong>
              <div className="result-list">
                {result.blocks.map((f, i) => (
                  <div className="result-item" key={i}>
                    <strong>{f.title}</strong>
                    <span className="muted">{f.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.warns.length > 0 && (
            <div className="result-block warn">
              <strong>要留意的边界（{result.warns.length}）</strong>
              <div className="result-list">
                {result.warns.map((f, i) => (
                  <div className="result-item" key={i}>
                    <strong>{f.title}</strong>
                    <span className="muted">{f.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="result-block pending">
            <strong>必须人工确认（{result.pendings.length}）</strong>
            <div className="result-list">
              {result.pendings.slice(0, 6).map((f, i) => (
                <div className="result-item" key={i}>
                  <strong>{f.title}</strong>
                  <span className="muted">{f.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {result.timeline && (
            <div className="result-block ok">
              <strong>倒排时间线</strong>
              <div className="result-list">
                <span>
                  最晚接种日 <b>{result.timeline.vaccineLatest}</b>（申报时已满 21 天）
                </span>
                <span>
                  最晚申报日 <b>{result.timeline.declareBy}</b>
                </span>
                <span>
                  出证窗口 <b>{result.timeline.permitEarliest}</b> 起（A 证 5 天）
                </span>
                <span className="muted">{result.timeline.validityNote}</span>
                <span className="muted">{result.timeline.localNote}</span>
              </div>
            </div>
          )}

          <a
            className="text-link"
            href="https://www.12306.cn/index/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <External size={16} /> 打开12306
          </a>

            <section className="sketch-card checklist-card">
              <h2>
                <Sparkle size={18} /> 携带资料清单（{trip.city} · {pet.species === "cat" ? "猫" : "犬"}）
              </h2>
              <div className="result-list">
                {result.checklist.map((c) => (
                  <label key={c.id} className="check-row">
                    <input
                      type="checkbox"
                      checked={checkedItems.includes(c.id)}
                      onChange={() =>
                        setCheckedItems((prev) =>
                          prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id]
                        )
                      }
                    />
                    <span>
                      <strong>{c.title}</strong>
                      {c.important && <em> · 容易漏带</em>}
                      {c.conditional && <em> · 条件项</em>}
                      <span className="muted" style={{ display: "block" }}>
                        {c.detail}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  className="sketch-btn filled"
                  onClick={() => {
                    saveFromCheck({
                      petName: pet.name || "这趟",
                      species: pet.species,
                      breed: pet.breed,
                      city: trip.city,
                      district: trip.district,
                      date: trip.date,
                      trainNo: trip.trainNo,
                      purpose: trip.purpose,
                      mode: trip.mode,
                      petCount: Number(trip.petCount) || 1,
                      done: checkedItems,
                    });
                    setSaved(true);
                    track("trip_saved", { city: trip.city, species: pet.species, payload: { purpose: trip.purpose } });
                    router.push("/notebook");
                  }}
                >
                  {saved ? "已保存，去手账看" : "保存到我的手账"}
                </button>
                <Link className="text-link" href="/library">
                  查这条规则的出处
                </Link>
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  );
}
