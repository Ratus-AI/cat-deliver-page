"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { rules } from "@/lib/data/rules";
import { locations } from "@/lib/data/locations";
import { sources } from "@/lib/data/sources";
import {
  CATEGORY_LABEL,
  CATEGORY_TABS,
  STATUS_LABEL,
  STATUS_FILTERS,
  CITY_FILTERS,
  badgeClass,
  bracketMeta,
} from "@/lib/labels";
import { filterKnowledge } from "@/lib/filter";
import { track } from "@/lib/client";
import { Search, ChevronDown, ChevronRight, Shield, Download, Book, Info, X } from "@/components/icons";

const STATUS_TEXT = {
  published: "“公开资料”表示找到来源，不表示已获得当日机构确认。航空限制与铁路规则分开保存。",
  historical: "“历史依据”来自旧答复或旧公告，地址、电话、时段都可能已变。",
  needs_confirmation: "“待确认”表示只拿到框架，具体门牌、时段或口径尚未取得。",
};

export default function LibraryPage() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("all");
  const [status, setStatus] = useState("all");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (detail && !el.open) el.showModal();
    if (!detail && el.open) el.close();
  }, [detail]);

  // 搜索埋点：防抖 500ms，并在离开/失焦时补一次，避免用户搜完立刻切走就漏计。
  // 同一个关键词只记一次，靠 lastReportedRef 去重。
  const lastReportedRef = useRef("");
  const reportSearchRef = useRef(() => {});
  useEffect(() => {
    const kw = q.trim();
    // 至少 2 个字就记：中文地名多是两个字（浦东、北京、上海），
    // 原来卡 3 个字会把这类最常见的搜索整段漏掉。
    if (kw.length < 2) return;
    const fire = () => {
      if (lastReportedRef.current === kw) return;
      lastReportedRef.current = kw;
      track("library_search", { city, payload: { q: kw.slice(0, 40), tab } });
    };
    reportSearchRef.current = fire;
    const t = setTimeout(fire, 500);
    return () => clearTimeout(t);
  }, [q, city, tab]);

  useEffect(() => {
    // 页面隐藏或组件卸载前补报一次还没记下的搜索
    const flush = () => reportSearchRef.current();
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("pagehide", flush);
      reportSearchRef.current();
    };
  }, []);

  const { rules: matchedRules, locations: matchedLocations } = useMemo(
    () => filterKnowledge({ rules, locations }, { q, city, status, tab }),
    [q, city, status, tab]
  );

  const exportJson = () => {
    track("export", { payload: { tab, city, status, q: q.trim().slice(0, 40) } });
    const blob = new Blob(
      [JSON.stringify({ generatedAt: new Date().toISOString(), rules, locations, sources }, null, 2)],
      { type: "application/json" }
    );
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = "maohaizi-data.json";
    a.click();
    // 立刻 revoke 在 Safari 上偶发下载失败，延迟释放
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="library-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE REFERENCE SHELF</span>
          <h1 className="page-title">
            资料小书架<span className="pencil-dot">。</span>
          </h1>
          <p>每一条准备事项，都把出处留在这里。</p>
        </div>
        <Book size={40} />
      </div>

      <div className="library-stats">
        <div>
          <strong>{rules.length}</strong>
          <span>条分类规则</span>
        </div>
        <div>
          <strong>{locations.length}</strong>
          <span>个办理 / 站点记录</span>
        </div>
        <div>
          <strong>{sources.length}</strong>
          <span>个可回链来源</span>
        </div>
        <span className="last-check">
          <Shield size={17} />
          资料版本 2026-11-25
        </span>
      </div>

      <div className="paper-callout">
        <Info size={16} />
        <span>资料来自内置公开数据；数据库只保存行程与匿名统计。</span>
      </div>

      <div className="library-controls">
        <label className="search-field">
          <Search size={18} />
          <input
            placeholder="搜索品种、区县、材料或办理点"
            aria-label="搜索资料"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <div className="library-filters">
          <label className="field">
            <span>城市</span>
            <span className="select-wrap">
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                {CITY_FILTERS.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </span>
          </label>
          <label className="field">
            <span>资料状态</span>
            <span className="select-wrap">
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUS_FILTERS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </span>
          </label>
        </div>
      </div>

      <div className="library-tabs" aria-label="资料分类">
        {CATEGORY_TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? "active" : ""}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="library-context">
        <Info size={15} />
        <span>{STATUS_TEXT[status] || STATUS_TEXT.published}</span>
        <button className="text-link" onClick={exportJson}>
          导出资料
          <Download size={15} />
        </button>
      </div>

      <div className="knowledge-list">
        {matchedRules.map((r) => (
          <button key={r.id} type="button" className="knowledge-row" onClick={() => setDetail(r)}>
            <span className="knowledge-symbol">
              <Book size={20} />
            </span>
            <span className="knowledge-main">
              <span className="knowledge-meta">{bracketMeta(r)}</span>
              <strong>{r.title}</strong>
              <span>{r.description}</span>
            </span>
            <span className={badgeClass(r.status)}>{STATUS_LABEL[r.status]}</span>
            <ChevronRight size={18} />
          </button>
        ))}

        {matchedLocations.map((l) => (
          <button key={l.id} type="button" className="knowledge-row" onClick={() => setDetail(l)}>
            <span className="knowledge-symbol">
              <Search size={20} />
            </span>
            <span className="knowledge-main">
              <span className="knowledge-meta">{bracketMeta(l)}</span>
              <strong>{l.title}</strong>
              <span>
                {l.address ? `${l.address}　` : ""}
                {l.phone ? `电话 ${l.phone}` : ""}
                {l.hours ? `　${l.hours}` : ""}
              </span>
              <span className="muted">{l.notes}</span>
            </span>
            <span className={badgeClass(l.status)}>{STATUS_LABEL[l.status]}</span>
            <ChevronRight size={18} />
          </button>
        ))}

        {matchedRules.length + matchedLocations.length === 0 && (
          <div className="paper-callout">
            <Info size={16} />
            <span>没有匹配的资料，换个关键词或清空筛选。</span>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="detail-dialog"
        aria-labelledby="detail-title"
        onClose={() => setDetail(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDetail(null);
        }}
      >
        {detail && (
          <div className="detail-inner">
            <button type="button" className="icon-button close-dialog" onClick={() => setDetail(null)} aria-label="关闭">
              <X size={18} />
            </button>
            <span className="knowledge-meta">{bracketMeta(detail)}</span>
            <h2 id="detail-title">{detail.title}</h2>
            {detail.description && <p>{detail.description}</p>}
            {detail.notes && <p>{detail.notes}</p>}
            <dl>
              {detail.address && (
                <div>
                  <dt>地址</dt>
                  <dd>{detail.address}</dd>
                </div>
              )}
              {detail.phone && (
                <div>
                  <dt>电话</dt>
                  <dd>{detail.phone}</dd>
                </div>
              )}
              {detail.hours && (
                <div>
                  <dt>时间</dt>
                  <dd>{detail.hours}</dd>
                </div>
              )}
              <div>
                <dt>状态</dt>
                <dd>{STATUS_LABEL[detail.status] || detail.status}</dd>
              </div>
            </dl>
            {Array.isArray(detail.materials) && detail.materials.length > 0 && (
              <>
                <h3>材料清单</h3>
                <div className="result-list">
                  {detail.materials.map((m) => (
                    <div className="result-item" key={m.id}>
                      <strong>{m.title}</strong>
                      <span className="muted">{m.detail}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {(() => {
              const src = sources.filter((s) => (detail.sourceIds || []).includes(s.id));
              if (!src.length) return null;
              return (
                <>
                  <h3>原始来源</h3>
                  {src.map((s) => (
                    <a key={s.id} className="detail-source" href={s.url} target="_blank" rel="noreferrer">
                      <span>{s.publisher}</span>
                      <strong>{s.title}</strong>
                    </a>
                  ))}
                </>
              );
            })()}
          </div>
        )}
      </dialog>
    </section>
  );
}