# 部署到 dev

本仓库负责应用镜像、Service、Deployment、PVC 和 ConfigMap。
**infra 仓库**负责共享 ALB 入口、证书/DNS、StorageClass、TargetGroupBinding。
接入方式对齐 `Ratus-AI/xhs-model-page` 的 `adhd-studio`。

- dev 活动入口：`https://app.ratus.ai/channel/maohaizi`（infra 配好共享路径后）
- 应用名：`maohaizi`，命名空间：`ratus`
- 镜像：`harbor.office.us.ratus.ai/ratus/maohaizi:<git-sha>`，`linux/amd64`

## 首次准备（infra 侧）

1. 在 infra 仓库按 runbook 给共享 ALB 增加 `/channel/maohaizi` 路径，复用现有 ALB；
   创建 TargetGroupBinding `maohaizi-public`，健康检查走容器 8080 端口的 `/api/health`。
2. 创建 StorageClass `maohaizi-ebs-retain`（gp3、Retain、加密）。若 infra 倾向复用
   `adhd-studio-ebs-retain`，改 `deploy/k8s/maohaizi.yaml` 里那一行即可。
3. 确认 `ratus` namespace 有 `ratus-pull` 镜像拉取 Secret，且带
   `eks.amazonaws.com/pod-readiness-gate-inject=enabled` 标签。
4. 在 GitHub 仓库 `Ratus-AI/cat-deliver-page` 的 `dev` Environment 配好
   `HARBOR_USER` / `HARBOR_TOKEN`；确认 `dev-github-deployer` 的 OIDC 信任覆盖本仓库。
5. 建立 `dev` 分支（发布必须从 `dev` 手动触发）。

本应用**不需要任何 Secret**：无登录、无后台、无第三方凭证，SQLite 落在 PVC 上。

## 发布

代码合并到 `dev` 后，在 GitHub Actions 手动运行 **Dev checks and deployment**：

1. https://github.com/Ratus-AI/cat-deliver-page/actions/workflows/deploy-dev.yml
2. 右上角 **Run workflow** → Branch 选 **dev**
3. 流水线：`pnpm install` → `npm test` → 子路径构建 → 构建并推送 Harbor 镜像
   → GitHub OIDC 连 `dev-eks` → 检查前置资源 → `kubectl apply` → 等 rollout 和 ALB readiness gate。

PR 和 push 到 `dev` 只跑检查，不发布。

**改部署路径**：只需改 `.github/workflows/deploy-dev.yml` 里的 `DEV_BASE_PATH`。
`NEXT_PUBLIC_BASE_PATH` 是构建期变量（会内联进客户端 JS），改完必须重新构建镜像，
不是改个 ConfigMap 就生效。

## 验证

```sh
kubectl --context ratus-dev-admin -n ratus rollout status deploy/maohaizi
kubectl --context ratus-dev-admin -n ratus exec deploy/maohaizi -c app -- \
  node -e "fetch('http://127.0.0.1:3000/channel/maohaizi/api/health').then(async r=>{const h=await r.json();console.log(h);if(!r.ok)process.exit(1)})"
kubectl --context ratus-dev-admin -n ratus port-forward deploy/maohaizi 3000:3000
```

公网入口验证：

```sh
curl -s -o /dev/null -w '%{http_code}\n' https://app.ratus.ai/channel/maohaizi/
curl -s https://app.ratus.ai/channel/maohaizi/api/health
```

必须实际走一遍：自查 → 保存行程 → 手账读取 → 统计页有数据 → 重启 Pod 后数据仍在。

## 备份与回滚

```sh
# 在线备份（WAL 安全），备份文件落在 /data
kubectl -n ratus exec deploy/maohaizi -c app -- bash scripts/backup-db.sh /data/backups
# 拷出集群
kubectl -n ratus cp $(kubectl -n ratus get pod -l app=maohaizi -o jsonpath='{.items[0].metadata.name}'):/data/backups/<file>.sqlite ./maohaizi-backup.sqlite -c app

kubectl -n ratus rollout undo deploy/maohaizi
```

- PVC 是 `ReadWriteOncePod` + `Retain`，**Retain 不是备份**。
- 回滚镜像不回滚数据库 schema；升级前先备份并演练恢复。
- 单副本 + `Recreate`，升级期间会有短暂不可用。

## 本地检查

```sh
pnpm install --frozen-lockfile
npm test
NEXT_PUBLIC_BASE_PATH=/channel/maohaizi node node_modules/next/dist/bin/next build
NEXT_PUBLIC_BASE_PATH=/channel/maohaizi node node_modules/next/dist/bin/next start -p 4000
# 打开 http://localhost:4000/channel/maohaizi
```
