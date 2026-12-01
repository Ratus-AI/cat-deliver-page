from playwright.sync_api import sync_playwright
U = "http://127.0.0.1:4000"
fails = []
def check(name, cond, extra=""):
    print(("  ✅ " if cond else "  ❌ ") + name + (f"   {extra}" if extra else ""))
    if not cond: fails.append(name)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    ctx = b.new_context(viewport={"width":390,"height":844}, device_scale_factor=2,
                        is_mobile=True, has_touch=True)
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:150]))
    pg.on("response", lambda r: errs.append(f"HTTP{r.status} {r.url.split('/')[-1]}") if r.status >= 400 else None)

    print("\n【1】首页 → 自查（客户端路由）")
    pg.goto(f"{U}/", wait_until="networkidle"); pg.wait_for_timeout(500)
    pg.click('.hero-actions a.sketch-btn')
    pg.wait_for_url("**/check", timeout=5000)
    check("首页 CTA 跳到 /check", pg.url.endswith("/check"), pg.url)

    print("\n【2】第一步：状态 + 品种 + 折叠区")
    pg.click('label:has-text("确认不存在以上状态")'); pg.wait_for_timeout(300)
    pg.select_option('.pet-basics select', '异国短毛猫（加菲）'); pg.wait_for_timeout(400)
    check("第一步不再暴露结果侧栏", len(pg.query_selector_all('aside.planner-aside')) == 0)
    pg.click('.form-disclosure summary'); pg.wait_for_timeout(300)
    pg.fill('input[placeholder="例如：糯米"]', "糯米")
    pg.fill('.form-disclosure input[type=date]', "2024-06-01")
    pg.fill('input[placeholder="还没量"] >> nth=0', "4.2")
    pg.wait_for_timeout(300)

    print("\n【3】第二步：行程")
    pg.click('button:has-text("继续填写行程")'); pg.wait_for_timeout(600)
    pg.fill('input[type=date] >> nth=0', "2026-12-20")
    pg.fill('input[placeholder="例如：长宁区"]', "长宁区")
    pg.wait_for_timeout(600)
    check("车次输入已删除", len(pg.query_selector_all('input[placeholder="例如：G119"]')) == 0)
    check("提示去 12306 手机端查车次", "12306 手机端查询" in pg.inner_text('main'))

    print("\n【3b】第三步：查看结果")
    check("有查看结果按钮", len(pg.query_selector_all('button:has-text("查看自查结果")')) == 1)
    pg.click('button:has-text("查看自查结果")'); pg.wait_for_timeout(700)
    check("URL 带 step=3", "step=3" in pg.url, pg.url.split('/')[-1])
    main = pg.inner_text('main')
    check("短鼻给出警告", "短鼻类需要主动告知" in main)
    check("时间线含最晚申报 2026-12-17", "2026-12-17" in main)
    check("时间线含出证窗口 2026-12-16", "2026-12-16" in main)
    check("上海提示纸质证明", "纸质" in main)

    print("\n【4】保存到我的手账（真写入）")
    before = pg.evaluate("()=>localStorage.getItem('mhz-notebook-v1')")
    check("保存前为空", before is None, str(before)[:30])
    pg.click('button:has-text("保存到我的手账")')
    pg.wait_for_url("**/notebook", timeout=5000); pg.wait_for_timeout(600)
    stored = pg.evaluate("()=>JSON.parse(localStorage.getItem('mhz-notebook-v1')||'[]')")
    check("写入 1 条行程", len(stored) == 1, f"实际 {len(stored)}")
    if stored:
        t = stored[0]
        check("带宠物名", t.get("petName") == "糯米", t.get("petName"))
        check("不再存车次", t.get("trainNo") == "", repr(t.get("trainNo")))
        check("带日期", t.get("date") == "2026-12-20", t.get("date"))
        check("带区", t.get("district") == "长宁区", t.get("district"))

    print("\n【5】手账渲染")
    pg.reload(wait_until="networkidle"); pg.wait_for_timeout(600)
    body = pg.inner_text('body')
    check("显示宠物名", "糯米" in body)
    check("显示倒排", "最晚申报" in body)
    rows = pg.query_selector_all('.check-row')
    check("清单 >= 8 行", len(rows) >= 8, f"{len(rows)} 行")

    print("\n【6】勾选 → 进度 → 刷新保留")
    pct = lambda: [x for x in pg.eval_on_selector_all('article.sketch-card strong','e=>e.map(x=>x.textContent)') if x.endswith('%')]
    check("初始 0%", pct() and pct()[0] == "0%", str(pct()))
    pg.click('.check-row >> nth=0'); pg.wait_for_timeout(300)
    pg.click('.check-row >> nth=1'); pg.wait_for_timeout(300)
    first = pct()
    check("勾两项后上升", first and first[0] != "0%", str(first))
    done = pg.evaluate("()=>JSON.parse(localStorage.getItem('mhz-notebook-v1'))[0].done")
    check("勾选落库", len(done) == 2, str(done))
    pg.reload(wait_until="networkidle"); pg.wait_for_timeout(600)
    check("刷新后进度保留", pct() == first, f"{first} -> {pct()}")

    print("\n【7】资料页反向核对出处")
    pg.goto(f"{U}/library", wait_until="networkidle"); pg.wait_for_timeout(700)
    pg.fill('.search-field input', "新渔东路"); pg.wait_for_timeout(400)
    rowstext = pg.eval_on_selector_all('.knowledge-row','e=>e.map(x=>x.querySelector("strong").textContent+"|"+x.querySelector(".evidence-badge").textContent)')
    check("搜到长宁现址且标已核", any("长宁" in r and "官方原文已核" in r for r in rowstext), str(rowstext))
    pg.fill('.search-field input', "短鼻"); pg.wait_for_timeout(400)
    check("搜到短鼻告知规则", any("主动告知" in r for r in
          pg.eval_on_selector_all('.knowledge-row','e=>e.map(x=>x.querySelector("strong").textContent)')))
    stats = pg.eval_on_selector_all('.library-stats strong','e=>e.map(x=>x.textContent)')
    check("统计为 50/78/36", stats == ["50","78","36"], str(stats))

    print("\n【8】移动端底部导航")
    check("tab bar 显示", pg.eval_on_selector('.mobile-tabbar','e=>getComputedStyle(e).display') == 'grid')
    pg.click('.tabbar-item:has-text("手账")')
    pg.wait_for_url("**/notebook", timeout=5000)
    check("tab 跳转手账", pg.url.endswith("/notebook"), pg.url)


    print("\n【9】后端接口")
    import json as _json, urllib.request as _u
    h = _json.load(_u.urlopen(f"{U}/api/health"))
    check("health ok", h["ok"] is True)
    check("schema 版本一致", h["schemaVersion"] == h["expectedSchemaVersion"], str(h["schemaVersion"]))
    check("计数可读", isinstance(h["counts"]["trips"], int), str(h["counts"]))
    st = _json.load(_u.urlopen(f"{U}/api/stats?days=30"))
    check("stats 漏斗四段", len(st["funnel"]) == 4)
    check("stats 有行程数据", st["usage"]["trips"] >= 1, str(st["usage"]["trips"]))

    print("\n【10】统计页")
    pg.goto(f"{U}/stats", wait_until="networkidle"); pg.wait_for_timeout(1400)
    sb = pg.inner_text("body")
    check("漏斗渲染", "漏斗" in sb and "保存行程" in sb)
    check("城市与物种渲染", "城市" in sb and "物种" in sb)
    check("底部导航保持 4 格（统计不占位）", pg.eval_on_selector_all('.tabbar-item','e=>e.length') == 4)
    check("界面上没有统计入口", pg.eval_on_selector_all('a[href="/stats"]','e=>e.length') == 0)
    check("但 /stats 直连可访问", "漏斗" in sb)

    print(f"\n运行时错误 / 失败请求: {len(errs)}")
    for e in errs[:4]: print("   ", e)
    if errs: fails.append("运行时错误")
    b.close()

print("\n" + "="*50)
print("E2E 全部通过 ✅" if not fails else f"❌ 失败 {len(fails)} 项：{fails}")
