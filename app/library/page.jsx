"use client";

import { useEffect, useMemo, useState } from "react";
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
import { Search, ChevronDown, ChevronRight, Shield, Download, Book, Info } from "@/components/icons";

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

  useEffect(() => {
    const kw = q.trim();
    if (kw.length < 3) return;
    const t = setTimeout(() => track("library_search", { city, payload: { q: kw.slice(0, 40), tab } }), 900);
    return () => clearTimeout(t);
  }, [q, city, tab]);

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
    a.href = URL.createObjectURL(blob);
    a.download = "maohaizi-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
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
        <span>目前展示内置公开资料，数据库连接尚待恢复。</span>
        <button className="text-link">重试</button>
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
          <button key={r.id} className="knowledge-row">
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
          <button key={l.id} className="knowledge-row">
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

      <div className="source-shelf">
        <h2>
          <Shield size={20} /> 原始来源
        </h2>
        <div className="source-grid">
          {sources.map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
              <span>{s.publisher}</span>
              <strong>{s.title}</strong>
              <small>
                {s.publishedAt || "页面未标注日期"}
                <ChevronRight size={14} />
              </small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}