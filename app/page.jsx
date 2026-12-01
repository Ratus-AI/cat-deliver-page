import Link from "next/link";
import { withBasePath } from "@/lib/base-path.js";
import {
  Paw,
  Check,
  NotebookPen,
  Pin,
  CatFace,
  Sparkle,
  External,
  Clipboard,
  Calendar,
  Book,
} from "@/components/icons";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="mini-dash" /> RATUS CHANNEL · 高铁带宠旅行手账
          </span>
          <h1>
            下一站，
            <br />
            <span className="hand-underline">我们一起到。</span>
          </h1>
          <p className="hero-description">
            从第一份证明，到车站的最后一步。
            <br />
            把毛孩子的出发准备，写成一本不慌张的小手账。
          </p>
          <div className="hero-actions">
            <Link href="/check" className="sketch-btn filled">
              <NotebookPen size={19} />
              为毛孩子计划行程
            </Link>
          </div>
          <div className="hero-secondary">
            <Link href="/library" className="text-link">
              先翻翻出行指南
            </Link>
          </div>
          <div className="hero-assurance">
            <span>
              <Check size={16} /> 按你的行程整理
            </span>
            <span>
              <Check size={16} /> 无需上传完整证件
            </span>
          </div>
        </div>

        <div className="hero-art">
          <span className="art-note">
            行李里，要装下你呀 <Sparkle size={16} />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/illustrations/hero-pets.webp")}
            alt="三只铅笔手绘小猫和一只小狗围着旅行箱，准备一起出发"
            fetchPriority="high"
          />
          <span className="art-caption">
            <span className="scribble-line" /> The best trips have paws.
          </span>
          <span className="spark hero-spark" aria-hidden="true">
            ✳
          </span>
        </div>
      </section>

      <section className="quick-strip">
        <div className="quick-intro">
          <span className="tiny-label">FIRST THINGS FIRST</span>
          <h2>出发前，先把这三件事弄清楚。</h2>
        </div>
        <div className="quick-buttons">
          <Link href="/check">
            <CatFace size={26} />
            <span>TA能坐高铁吗？</span>
          </Link>
          <Link href="/library">
            <Pin size={26} />
            <span>证明该去哪儿办？</span>
          </Link>
          <Link href="/notebook">
            <Clipboard size={26} />
            <span>到站后怎么交接？</span>
          </Link>
        </div>
      </section>

      <section className="official-query">
        <Paw size={30} />
        <div>
          <h2>先去官方，查查这一趟</h2>
          <p>
            在铁路12306客户端，提供宠物托运服务的车次会标注
            <span className="pet-service-mark">宠</span>
            ，可通过“宠物托运”功能查询宠物托运仓位。
          </p>
        </div>
        <a
          className="sketch-btn"
          href="https://www.12306.cn/index/"
          target="_blank"
          rel="noopener noreferrer"
        >
          打开12306官方网站
          <External size={16} />
        </a>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ONE PAW AT A TIME</span>
            <h2>复杂的准备，慢慢勾好。</h2>
          </div>
          <span className="margin-note">你负责期待，我们帮你理清。</span>
        </div>

        <div className="feature-grid">
          <article className="sketch-card feature one">
            <span className="tape" />
            <span className="icon-scribble blue">
              <Clipboard size={24} />
            </span>
            <h3>先看看，适不适合</h3>
            <p>
              品种、年龄、体型和当前状态，
              <br />
              重要的条件放在第一步。
            </p>
            <Link href="/check" className="text-link">
              带TA做个出行自查
            </Link>
            <CatFace size={40} />
          </article>

          <article className="sketch-card feature two">
            <span className="icon-scribble amber">
              <Calendar size={24} />
            </span>
            <h3>今天只做眼前这一步</h3>
            <p>
              按出发日期，把办证、预约、
              <br />
              交接安排成可勾选的清单。
            </p>
            <Link href="/notebook" className="text-link">
              写下这趟小旅行
            </Link>
            <span className="pencil-check">✓</span>
          </article>

          <article className="sketch-card feature three">
            <span className="icon-scribble green">
              <Book size={24} />
            </span>
            <h3>每条信息，都有出处</h3>
            <p>
              公开依据、历史资料、待确认项，
              <br />
              分开放好，也把来源留给你。
            </p>
            <Link href="/library" className="text-link">
              去资料小书架看看
            </Link>
            <Sparkle size={34} />
          </article>
        </div>
      </section>

      <section className="bottom-note">
        <Paw size={28} />
        <div>
          <h2>带TA一起走，准备也可以很温柔。</h2>
          <p>
            上海、北京优先整理，其他热门城市的地方细则持续补充。
            <br />
            具体车次与仓位，请以12306／中铁快运的本次查询为准。
          </p>
        </div>
        <Link href="/notebook" className="sketch-btn">
          开始写手账
        </Link>
      </section>
    </>
  );
}