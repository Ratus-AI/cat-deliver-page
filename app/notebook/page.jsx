"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildChecklist } from "@/lib/check";
import { addDays, fmtDate, parseDate } from "@/lib/labels";
import { NotebookPen, Plus, Check, Paw, External, X } from "@/components/icons";

import { readTrips, writeTrips, syncTrips, pushDone, removeTrip, tripLabel } from "@/lib/store";

export default function NotebookPage() {
  const [trips, setTrips] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTrips(readTrips());
    setReady(true);
    // 有后端就拉一次，合并后回写本地
    syncTrips().then((merged) => setTrips(merged));
  }, []);
  useEffect(() => {
    if (!ready) return;
    writeTrips(trips);
  }, [trips, ready]);

  const toggle = (id, itemId) =>
    setTrips((list) => {
      const next = list.map((t) =>
        t.id === id
          ? {
              ...t,
              done: (t.done || []).includes(itemId)
                ? t.done.filter((x) => x !== itemId)
                : [...(t.done || []), itemId],
            }
          : t
      );
      const changed = next.find((t) => t.id === id);
      if (changed) pushDone(changed); // 异步同步勾选，失败不影响本地
      return next;
    });

  const remove = (id) => {
    setTrips((list) => list.filter((t) => t.id !== id));
    removeTrip(id);
  };

  return (
    <section className="library-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">OUR LITTLE ADVENTURES</span>
          <h1 className="page-title">
            我的旅行手账<span className="pencil-dot">。</span>
          </h1>
          <p>从第一步到最后一步，都好好记着。</p>
        </div>
        <Paw size={38} />
      </div>

      <div className="paper-callout">
        <Check size={16} />
        <span>手账保存在这台设备（localStorage），不上传任何证件。</span>
        <Link className="text-link" href="/check">
          <Plus size={16} /> 再做一次自查
        </Link>
      </div>

      {trips.length === 0 && (
        <div className="sketch-card" style={{ textAlign: "center", padding: "42px 24px" }}>
          <Paw size={40} />
          <h2 style={{ marginTop: 12 }}>还没有写下的行程</h2>
          <p className="muted">
            手账是存档：先做一次自查，把宠物信息填一次，之后返程可以直接复用。
          </p>
          <div className="form-actions" style={{ justifyContent: "center" }}>
            <Link href="/check" className="sketch-btn filled">
              带TA做个出行自查
            </Link>
          </div>
        </div>
      )}

      {trips.map((t) => {
        const items = buildChecklist({ city: t.city, species: t.species, district: t.district });
        const done = Array.isArray(t.done) ? t.done : [];
        const pct = items.length
          ? Math.round((done.filter((d) => items.some((i) => i.id === d)).length / items.length) * 100)
          : 0;
        const depart = parseDate(t.date);
        return (
          <article key={t.id} className="sketch-card" style={{ marginBottom: 22 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <div>
                <h2 style={{ margin: 0 }}>{tripLabel(t)}</h2>
                <span className="muted">
                  {t.city}
                  {t.district ? ` / ${t.district}` : ""} · {t.date || "日期待定"}
                  {t.trainNo ? ` · ${t.trainNo}` : ""}
                </span>
              </div>
              <div className="row" style={{ gap: 14 }}>
                <strong>{pct}%</strong>
                <button className="text-link" onClick={() => remove(t.id)} aria-label="删除行程">
                  <X size={16} />
                </button>
              </div>
            </div>

            <div
              style={{
                height: 8,
                border: "1px dashed #9e8c6f",
                marginTop: 14,
                position: "relative",
              }}
            >
              <div style={{ width: `${pct}%`, height: "100%", background: "#2c2c2c22" }} />
            </div>

            {depart && (
              <p className="muted" style={{ marginTop: 10 }}>
                倒排：最晚申报 {fmtDate(addDays(depart, -3))} · 出证窗口从{" "}
                {fmtDate(addDays(depart, -4))} 起 · 出发 {fmtDate(depart)}
              </p>
            )}

            <div className="result-list">
              {items.map((c) => (
                <label
                  key={c.id}
                  className="check-row"
                >
                  <input
                    type="checkbox"
                    checked={done.includes(c.id)}
                    onChange={() => toggle(t.id, c.id)}
                  />
                  <span>
                    <strong className={done.includes(c.id) ? "check-done" : ""}>{c.title}</strong>
                    <span className="muted" style={{ display: "block" }}>
                      {c.detail}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            <div className="form-actions">
              <Link className="text-link" href={`/check?from=${encodeURIComponent(t.id)}`}>
                <Plus size={16} /> 用这趟再出发
              </Link>
              <a
                className="text-link"
                href="https://www.12306.cn/index/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <External size={16} /> 去 12306 查这趟
              </a>
              <Link className="text-link" href="/library">
                核对依据
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}