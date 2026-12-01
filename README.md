# 毛孩子出发倒计时 · 复刻版

高铁带宠旅行手账。**Next.js 15 App Router + React 19**，无 UI 框架依赖，样式沿用原站样式表，数据来自原站内置资料库。

```bash
pnpm install          # 这个目录用 pnpm，理由见「安装」一节
node node_modules/next/dist/bin/next dev
# 打开 http://localhost:3000
```

## 五个视图

| 路由 | 页面 | 做什么 |
|---|---|---|
| `/` | 首页 | Hero、三问快捷入口、12306 官方查询、三张能力卡 |
| `/check` | 出行自查 | 两步表单 + 规则引擎，实时给出拦截项 / 待确认项 / 倒排时间线 / 材料清单 |
| `/notebook` | 我的手账 | 本地优先保存 + 服务端同步，按行程生成可勾选清单 + 进度 |
| `/library` | 资料小书架 | 50 条规则 + 78 个机构 + 36 个来源，搜索 / 城市 / 状态 / 分类四维联动 |
| `/stats` | 使用统计 | 漏斗、城市/物种分布、最常卡住的规则 |

## 数据来自哪里

原站把规则、机构、来源以 JSON 形式内嵌在客户端 chunk 里。复刻后实际有 50 条规则、78 个机构、36 条来源：

```
lib/data/rules.js      50 条分类规则（含 condition / materials / status）
lib/data/locations.js  78 个办理与站点记录（地址、电话、工作时间、备注）
lib/data/sources.js    36 条可回链来源（机构、标题、URL、日期）
```

字段语义照原站保留：

| 字段 | 含义 |
|---|---|
| `category` | `railway` 铁路承运 / `permit` 地方办证 / `station` 车站交接 / `breed` 品种与状态 |
| `status` | `published` 公开资料 / `historical` 历史依据 / `needs_confirmation` 待确认 |
| `locationRole` | `declaration_point` 申报点 / `consultation` 咨询电话 / `station` 车站营业部 |

## 规则引擎（`lib/check.js`）

不是把文案堆在页面上，而是按原站规则条目的 `condition` 真算：

```js
evaluate(pet, trip) → { blocks, warns, pendings, oks, timeline, checklist }
```

已实现判定：

- 体型：体重 >15kg / 肩高 >40cm / 身长 >52cm → 拦截
- 状态：怀孕、生病 → 拦截；哺乳期、分娩后 7 天 → 警告
- 年龄：<3 月龄 → 拦截（官方禁运）；≤15 周 → 警告（2025 承运说明边界）
- 品种：未知/混种 → 待确认；短鼻 → 警告（**明确限制只见于航空规则**，铁路要主动告知）；烈性犬 → 待确认
- 数量：同行 >2 只 / 单独行 >1 只 → 拦截
- 免疫：接种到出发 <21 天 → 拦截（长宁明文）；>1 年 → 警告；否则通过
- 恒定的三条人工确认：跨区办证 ≠ 车站验收、实时仓位未接入、到站交接时间不通用

**倒排时间线**（`timeline`）：

```
最晚接种日 = 出发日 − 3（申报） − 21（满21天）
最晚申报日 = 出发日 − 3
出证窗口   = 出发日 − 4 起（A 证 5 天，含出证当日）
```

材料清单按 `city + species` 从 `permit.carry.documents` 里取对应分支（北京猫 / 上海长宁猫 / 上海普陀猫…），再拼上三条通用项（申报、到站、预约）。

## 样式策略

| 文件 | 作用 |
|---|---|
| `app/globals.css` | 原站样式表，**一个字节没改** |
| `app/mobile-patch.css` | 移动端覆盖层（grid 溢出、触控 44px、字号、刘海屏、iOS 输入缩放） |
| `app/site.css` | 复刻特有：`next/link` 基线、结果块配色、底部 Tab Bar |

字体走 `public/fonts/` 的 `Pet Wenkai` + `Pet Caveat`，主图 `public/illustrations/hero-pets.webp`（900px，183KB）。

## 安装

**用 pnpm，不用 npm。** 这台机器的 `~/.npm` 里有 root 归属文件，npm 会报：

```
npm error To permanently fix this problem, please run: sudo chown -R 501:20 "/Users/caoyingxu/.npm"
```

两种解法：

```bash
# A. 修权限（一劳永逸）
sudo chown -R 501:20 ~/.npm

# B. 换 pnpm（已经在用）
pnpm install
```

pnpm 版本锁定在 `package.json` 的 `packageManager`（现在是 `pnpm@11.7.0`），CI 的 `pnpm/action-setup` 直接读这个字段，不再单独写 `version`——避免两处漂移。

**不要跑 `pnpm approve-builds`。** 原生依赖的构建授权已经固化在 `pnpm-workspace.yaml`：

```yaml
allowBuilds:
  better-sqlite3: true   # 自带 N-API prebuilds，通常无需编译，但显式允许更稳
  sharp: false           # Next 图片优化可选依赖，本项目没用 next/image，跳过
```

`approve-builds` 会把交互选择写成半成品占位符（历史上就写出过 `better-sqlite3: set this to true or false`），那个文件无法被 pnpm 解析，会让 `pnpm install` 直接非零退出——曾经就是 CI 挂掉的原因。要改开关，直接编辑上面两行。


## 后端（SQLite + API 路由）

配置方式对齐 [xhs-model-page](https://github.com/Ratus-AI/xhs-model-page)：`better-sqlite3` + 原生 `route.js` + 环境变量覆盖路径 + `/api/health` + 多阶段 Dockerfile。

### 接口

| 方法 | 路径 | 作用 |
|---|---|---|
| GET | `/api/health` | 数据库路径、schema 版本、行程/事件计数 |
| GET | `/api/trips?clientId=&limit=` | 列出本设备行程（**必带 clientId，缺失返回 400**） |
| POST | `/api/trips` | 新建；带客户端 `id` 时沿用，重复返回 **409** |
| GET/PATCH/DELETE | `/api/trips/[id]` | 读取 / 合并更新 / 删除（校验不通过返回 400） |
| POST | `/api/events` | 埋点批量写入，单次 ≤50 条，非法 `kind` 整批拒收 |
| GET | `/api/stats?days=30` | 漏斗、分布、规则命中 Top |

统一契约：成功 `{ ok: true, ... }`；失败 `{ ok: false, error, errors? }`，`guard()` 兜住异常返回 500 而不是抛栈。

### 数据库

`data/maohaizi.sqlite`（WAL），`db/schema.sql` 是可审阅的 DDL 副本，运行时由 `lib/db.js` 自动迁移。

| 表 | 关键字段 |
|---|---|
| `trips` | `id`（客户端生成，兼容离线幂等）、`client_id`、`species`、`city`、`district`、`depart_date`、`purpose`、`mode`、`pet_count`、`done`(JSON) |
| `events` | `at`、`kind`、`client_id`、`city`、`species`、`payload`(JSON) |
| `schema_migrations` | `version`、`applied_at` |

环境变量：`DATA_DIR`（默认 `./data`）、`DATABASE_PATH`。

### 统计口径

**匿名，不收集证件与个人信息**，只有 `client_id`（浏览器随机 UUID）与城市/物种/规则键。

- **漏斗**：开始自查 → 拿到结论 → 保存行程 → 勾过清单（`check_result` 每次会话只报一次，否则会虚高）
- **分布**：城市 / 物种 / 用途
- **规则命中**：`blocks` / `warns` / `pendings` 按 `ruleKey` 计数，看出大家卡在哪
- 页面在 `/stats`，底部导航第 5 格，桌面顶栏也有入口

### 离线优先

`lib/store.js` 是唯一存储入口：本地 `localStorage` 立即生效，联网后 `syncTrips()` 拉服务端合并；写入失败保留 `pendingSync` 标记，下次再推。断网、隐私模式都能正常用。

### 部署与备份

**`/data` 必须挂卷。** SQLite 存在容器里，不挂卷 = 容器一重建数据全没。

```bash
# 1. 构建
docker build -t maohaizi .

# 2. 启动（/data 存库，./backups 存备份，两者都在容器外）
mkdir -p backups
docker run -d --name maohaizi -p 3000:3000 \
  -v mhz-data:/data \
  -v "$PWD/backups:/app/backups" \
  maohaizi

# 3. 验证
curl -s http://127.0.0.1:3000/api/health   # 应返回 ok:true 且 database=/data/maohaizi.sqlite

# 4. 在线备份（WAL 安全），产物落在宿主机的 ./backups
docker exec maohaizi bash scripts/backup-db.sh /app/backups
```

本地不用 Docker 时：

```bash
npm run db:backup      # 在线备份到 ./backups/
npm run serve 4000     # 清端口 → 起服务 → 校验 chunk 一致性
```

### 集群（dev）

发布到 `ratus` 命名空间的 dev EKS（Harbor 镜像 + 共享 ALB 的 `/channel/maohaizi`），
完整步骤见 [`DEPLOYMENT.md`](./DEPLOYMENT.md)，在 GitHub Actions 的
**Dev checks and deployment** 里手动触发。

本地验证子路径构建：

```bash
NEXT_PUBLIC_BASE_PATH=/channel/maohaizi node node_modules/next/dist/bin/next build
NEXT_PUBLIC_BASE_PATH=/channel/maohaizi node node_modules/next/dist/bin/next start -p 4000
# 打开 http://localhost:4000/channel/maohaizi
```

`NEXT_PUBLIC_BASE_PATH` 是**构建期**变量（会内联进客户端 JS），改路径必须重新构建镜像；
运行时还要在 ConfigMap 里同名设置，否则 `next start` 的路由前缀和构建产物对不上。

## 测试

```bash
npm test          # 173 条单测，零依赖（node --test）
npm run test:e2e  # 10 段 34 项真人流程 + 后端接口（需先 ./scripts/serve.sh）
```

详见 `test/README.md`。

## 构建与验证

```bash
node node_modules/next/dist/bin/next build   # 直接调 next 的 bin，绕过 pnpm 的 deps 检查
node node_modules/next/dist/bin/next start
```

已验证（Playwright，Chrome）：

| 宽度 | 首页 | 自查 | 手账 | 资料 | 横向溢出 | console error |
|---|---|---|---|---|---|---|
| 320 | ✅ 2778 | ✅ | ✅ | ✅ | 无 | 0 |
| 375 / 390 | ✅ 2611 | ✅ 2083 | ✅ | ✅ 23098 | 无 | 0 |
| 768 | ✅ | ✅ 1543 | ✅ | ✅ | 无 | 0 |
| 1440 | ✅ | ✅ | ✅ | ✅ 14193 | 无 | 0 |

功能验证：

- 自查：勾「确认无异常」+ 布偶猫 + 体重 16kg → 正确弹出「单只体重上限 15 公斤」拦截
- 自查：出发日 2026-12-20 → 最晚申报 2026-12-17、出证窗口 2026-12-16 起、最晚接种 2026-11-26
- 资料：搜索「长宁」→ 8 条；状态=历史依据 → 20 条；页签=地方办证 → 62 条
- Tab Bar：≤760 显示，点「资料」正确跳转；桌面隐藏

## 目录结构

```
app/
├─ layout.jsx          全局骨架 + header/footer + 底部 Tab Bar
├─ globals.css         原站样式
├─ mobile-patch.css    移动端兼容层
├─ site.css            复刻补充
├─ page.jsx            首页
├─ check/page.jsx      出行自查（规则引擎调用方）
├─ notebook/page.jsx   我的手账（本地优先 + 服务端同步）
├─ library/page.jsx    资料小书架（搜索/筛选/导出 JSON）
├─ stats/page.jsx      使用统计（漏斗/分布/规则命中）
├─ api/                5 个后端路由（health / trips / trips[id] / events / stats）
└─ not-found.jsx       404
components/
├─ SiteHeader.jsx      导航 + 移动端抽屉
├─ SiteFooter.jsx
├─ MobileTabBar.jsx    底部四标签
└─ icons.jsx           20 个内联 SVG 图标
lib/
├─ db.js               SQLite 连接 + 迁移 + CRUD
├─ validation.js       入参校验（纯函数）
├─ stats.js            统计聚合（纯函数）
├─ api-helpers.js      懒连接 + 统一响应 + guard
├─ client.js           匿名设备 id + 埋点
├─ check.js            规则引擎 + 清单 + 时间线
├─ labels.js           分类/状态标签、日期工具
├─ cities.js           城市枚举
└─ data/               40 规则 / 47 机构 / 16 来源
```

## 与原站的差异

| 项 | 原站 | 复刻 |
|---|---|---|
| 我的手账 | 云端同步 | 本地优先 localStorage + 服务端同步 |
| 资料页 | 「数据库连接尚待恢复」+ 重试按钮 | 改为「资料来自内置公开数据」，去掉无效重试；点击行可查看详情与来源 |
| 导出 | 未实现 | 真导出 JSON |
| 移动端 | 靠汉堡菜单 | 底部 Tab Bar（≤760px）+ 隐藏汉堡 |
| 图片 | 1536×1024 PNG 3MB | 900px WebP 183KB |

## 下一步可做

1. 资料页 23000px 太长 → 按城市/状态分组折叠 + 搜索框 `position:sticky`
2. 筛选改底部抽屉（bottom sheet），窄屏两个 select 占两行
3. 手账接真实后端（保留 `lib/check.js` 的输出结构，接口层直接对接）
4. 把 `docs/` 里的检疫材料表做成可打印 PDF（带证面字段：目的地、有效期截止、车次）