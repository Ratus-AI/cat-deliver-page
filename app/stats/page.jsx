"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, Info, ChevronDown } from "@/components/icons";
import { withBasePath } from "@/lib/base-path.js";

// 采集口径修正上线日期：之前的「开始自查」等于页面浏览量
const COLLECTION_SINCE = "2026-12-01";

const RANGES = [7, 30, 90];

const Bar = ({ value, max, label, count }) => {
  const w = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
        <span>{label}</span>
        <strong>{count}</strong>
      </div>
      <div style={{ height: 6, border: "1px dashed #bfb29d", position: "relative" }}>
        <div style={{ width: `${w}%`, height: "100%", background: "#2c2c2c33" }} />
      </div>
    </div>
  );
};

export default function StatsPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    setData(null);
    fetch(withBasePath(`/api/stats?days=${days}`))
      .then((r) => r.json())
      .then((d) => alive && (d.ok ? setData(d) : setErr(d.error || "读取失败")))
      .catch(() => alive && setErr("连不上服务"));
    return () => {
      alive = false;
    };
  }, [days]);

  return (
    <section className="library-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">USAGE & FUNNEL</span>
          <h1 className="page-title">
            使用统计<span className="pencil-dot">。</span>
          </h1>
          <p>匿名计数，不收集证件与个人信息。</p>
        </div>
        <Shield size={40} />
      </div>

      <div className="paper-callout stat-baseline">
        <Info size={16} />
        <span>
          <strong>口径变更 {COLLECTION_SINCE}：</strong>
          此前的「开始自查」是进页面就计数，刷新和返回都会 +1，漏斗转化率偏高。
          现在改为真的动手填才计，且同一标签会话只记一次。{COLLECTION_SINCE} 之前的数据仍然保留，但两段不能直接对比。
        </span>
      </div>

      <div className="library-controls">
        <label className="field">
          <span>时间范围</span>
          <span className="select-wrap">
            <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
              {RANGES.map((r) => (
                <option key={r} value={r}>最近 {r} 天</option>
              ))}
            </select>
            <ChevronDown size={16} />
          </span>
        </label>
      </div>

      {err && (
        <div className="paper-callout">
          <Info size={16} />
          <span>{err}。确认已启动服务（/api/stats 需要 Node 运行时）。</span>
        </div>
      )}

      {!data && !err && <p className="muted">正在读取…</p>}

      {data && (
        <>
          <div className="library-stats">
            <div><strong>{data.usage.trips}</strong><span>条行程</span></div>
            <div><strong>{data.usage.checkStarts}</strong><span>次开始自查</span></div>
            <div><strong>{data.usage.librarySearches}</strong><span>次资料搜索</span></div>
            <div><strong>{data.usage.avgDoneItems}</strong><span>平均勾选项</span></div>
          </div>

          <h2>漏斗</h2>
          <div className="result-list">
            {data.funnel.map((f) => (
              <div key={f.step} className="result-block pending">
                <strong>{f.step}</strong>
                <span className="muted">
                  {f.count} 次 · 转换率 {f.pct}%
                </span>
                <div style={{ height: 6, border: "1px dashed #bfb29d", marginTop: 6 }}>
                  <div style={{ width: `${Math.min(f.pct, 100)}%`, height: "100%", background: "#567e9755" }} />
                </div>
              </div>
            ))}
          </div>

          <div className="row" style={{ gap: 32, alignItems: "flex-start", flexWrap: "wrap", marginTop: 28 }}>
            <div style={{ flex: "1 1 220px", minWidth: 0 }}>
              <h2>城市</h2>
              {data.trips.byCity.length === 0 && <p className="muted">还没有数据</p>}
              {data.trips.byCity.map((x) => (
                <Bar key={x.key} label={x.key} count={x.count} max={data.trips.byCity[0].count} />
              ))}
            </div>
            <div style={{ flex: "1 1 220px", minWidth: 0 }}>
              <h2>物种</h2>
              {data.trips.bySpecies.map((x) => (
                <Bar key={x.key} label={x.key === "cat" ? "猫" : x.key === "dog" ? "犬" : x.key} count={x.count} max={data.trips.bySpecies[0].count} />
              ))}
            </div>
          </div>

          <h2 style={{ marginTop: 28 }}>最常卡住的规则</h2>
          {data.outcomes.topBlocks.length === 0 && <p className="muted">最近没有拦截项。</p>}
          {data.outcomes.topBlocks.map((x) => (
            <Bar key={x.key} label={x.key} count={x.count} max={data.outcomes.topBlocks[0].count} />
          ))}

          <h2 style={{ marginTop: 28 }}>最常出现的提醒</h2>
          {data.outcomes.topWarns.map((x) => (
            <Bar key={x.key} label={x.key} count={x.count} max={data.outcomes.topWarns[0].count} />
          ))}

          <div className="form-actions" style={{ marginTop: 28 }}>
            <button className="text-link" onClick={() => { window.location.href = withBasePath("/api/stats?days=" + days); }}>
              看原始 JSON
            </button>
            <Link className="text-link" href="/">回首页</Link>
          </div>
        </>
      )}
    </section>
  );
}
