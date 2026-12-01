# 测试

## 单测（173 条，无需起服务）

```bash
npm test
```

跑的是纯函数与数据校验，`node --test` 内置，零依赖：

| 文件 | 条数 | 覆盖 |
|---|---|---|
| `check.test.js` | 28 | 规则引擎全分支：体型边界、状态、年龄、品种、数量、免疫 21 天窗口、检疫证明、无纸化提示、展演 15 天、恒定人工确认、倒排时间线、垃圾日期、清单构成 |
| `filter.test.js` | 17 | 四维筛选单独与组合、materials 参与搜索、null 字段不抛错、真实数据守卫 |
| `store.test.js` | 14 | 本地读写、进度计算、JSON 损坏/非数组/配额满降级 |
| `store-sync.test.js` | 17 | **同步层**：合并/覆盖/断网退回/409 改 PATCH/失败保留 pendingSync/clientId 隔离/tripLabel |
| `db.test.js` | 17 | 迁移幂等、CRUD、JSON 往返、损坏 done 容错、显式 id 幂等、重复 id 抛错、updatedAt 前进 |
| `api.test.js` | 16 | **真调 route handler**：health、创建/列表/更新/删除、400/404/409、events 批量与拒收、stats 汇总 |
| `api-helpers.test.js` | 3 | guard 兜异常、统一响应负载 |
| `stats.test.js` | 12 | 漏斗百分比、零除、规则命中排序、损坏 payload 跳过、未知字段归「未知」、时间线合并 |
| `validation.test.js` | 23 | 枚举、边界、非法 id 字符集、事件批量校验、统计参数夹紧 |
| `labels.test.js` | 11 | 日期解析/加减/闰年、非法日期溢出、枚举标签、bracketMeta、badgeClass |
| `data.test.js` | 13 | id 唯一、枚举合法、**sourceIds 无悬空**、每条规则有来源、上海 16 区、北京 28 点、长宁现址、短鼻非禁运、猫犬分支、上海猫不含抗体、引擎依赖 ruleKey |

## E2E（真人流程，需要先起服务）

```bash
node node_modules/next/dist/bin/next build
./scripts/serve.sh 4000      # 清端口 → 起服务 → 校验 chunk 一致性
npm run test:e2e
```

覆盖 10 段 34 项断言：首页 CTA → 自查两步 → **保存到我的手账（校验 localStorage 真写入）** → 手账渲染 → 勾选进度 → 刷新保留 → 资料页反向核对出处 → 移动端 tab → **后端接口（health / stats / SQLite 可写）** → 统计页渲染与入口，并断言全程 0 运行时错误 / 0 失败请求。

> 依赖本机 Python `playwright`（用 `channel="chrome"` 走系统 Chrome，不用下载浏览器）。

## 覆盖率

```bash
node --test --experimental-test-coverage test/*.test.js
```

| 文件 | 行 | 分支 | 函数 |
|---|---|---|---|
| `lib/db.js` | 100% | 86.7% | 100% |
| `lib/validation.js` | 100% | 95%+ | 100% |
| `lib/stats.js` | 100% | 96% | 100% |
| `lib/check.js` | 100% | 95.6% | 100% |
| `lib/filter.js` | 100% | 100% | 100% |
| `lib/store.js` | 100% | 91.7% | 100% |
| `lib/api-helpers.js` | 100% | 100% | 100% |
| `lib/labels.js` | 100% | 90.9% | 100% |
| `lib/data/*` | 100% | 100% | 100% |
| `app/api/**/route.js` | 100% | 82%+ | 75%+ |
| **合计** | **99.6%** | **95.6%** | **97.4%** |

## 变异测试（确认测试不是摆设）

手工改坏代码后跑 `npm test`，确认变红再恢复：

| 破坏方式 | 结果 |
|---|---|
| 某条 `sourceId` 改成不存在的值 | 1 条失败 |
| 某条规则 `status` 改成 `bogus` | 1 条失败 |
| 删掉长宁新渔东路那条记录 | 2 条失败 |
| `parseDate` 退回无溢出校验的旧实现 | 2 条失败 |
| `station` 页签让所有机构都显示 | 2 条失败 |
| 关键词匹配恒为真 | 6 条失败 |
