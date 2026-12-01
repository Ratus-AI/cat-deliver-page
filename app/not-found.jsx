import Link from "next/link";
import { Paw } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="sketch-card" style={{ textAlign: "center", padding: "64px 24px", margin: "60px 0" }}>
      <Paw size={44} />
      <h1 style={{ marginTop: 14 }}>这页走丢了。</h1>
      <p className="muted">可能是链接写错，也可能这趟车还没排上。</p>
      <div className="form-actions" style={{ justifyContent: "center" }}>
        <Link className="sketch-btn filled" href="/">回到首页</Link>
        <Link className="text-link" href="/library">翻资料小书架</Link>
      </div>
    </section>
  );
}
