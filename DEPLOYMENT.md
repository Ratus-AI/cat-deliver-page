# 部署到 dev

本仓库负责应用镜像、Service、Deployment、PVC 和 ConfigMap。
**infra 仓库**负责共享 ALB 入口、证书/DNS、StorageClass、TargetGroupBinding。
接入方式对齐 `Ratus-AI/xhs-model-page` 的 `adhd-studio`。

- dev 活动入口：`https://app.ratus.ai/channel/maohaizi`（infra 配好共享路径后）
- 应用名：`maohaizi`，命名空间：`ratus`
- 镜像：`harbor.office.us.ratus.ai/ratus/maohaizi:<git-sha>-<run-id>-<run-attempt>`，`linux/amd64`

## 首次准备（infra 侧）

1. 按 [infra 接入手册](https://github.com/Ratus-AI/infra/blob/main/docs/runbooks/dev-maohaizi.md)
   应用 dev Terraform，给共享 ALB 增加 `/channel/maohaizi` 路径和 IP target group。
   ALB 直接探测 Pod 的 `8080 /api/health`，公网带前缀的健康接口返回 404。
2. 创建加密 gp3 StorageClass `maohaizi-ebs-retain`，使用 `Retain` 和 `WaitForFirstConsumer`。
   确认 `ratus` 命名空间有 `ratus-pull` 镜像拉取 Secret，并带
   `eks.amazonaws.com/pod-readiness-gate-inject=enabled` 标签。
3. 先 apply [Service](deploy/k8s/service.yaml)，再应用 Terraform 输出的
   TargetGroupBinding `maohaizi-public`，指向 `maohaizi:80`，由 Service 转发到 Pod 的 8080 端口。
4. 按 infra 手册配置 `HARBOR_USER` 和 `HARBOR_TOKEN`。工作流可读取仓库级或
   `dev` Environment 的 Actions Secrets，并通过现有 `dev-github-deployer` 角色访问 EKS。

应用运行时使用 PVC 上的 SQLite。Harbor 凭据仅用于发布镜像和拉取镜像。

## 发布

代码合并到 `dev` 后，在 GitHub Actions 手动运行 **Dev checks and deployment**：

1. 打开 [发布工作流](https://github.com/Ratus-AI/cat-deliver-page/actions/workflows/deploy-dev.yml)。
2. 点 **Run workflow**，选择 **dev** 分支。
3. 工作流运行单测和子路径构建，然后通过 GitHub OIDC 连接 `dev-eks`，
   检查前置资源并对清单执行服务端 dry-run。前置检查通过后，工作流才推送镜像、
   应用清单，并验证 rollout、ALB readiness gate、SQLite 健康和公网入口。

PR 和 push 到 `dev` 只跑检查，不发布。

改部署路径时，同步更新 infra 的 ALB 规则和工作流里的 `DEV_BASE_PATH`。
`NEXT_PUBLIC_BASE_PATH` 会内联进客户端 JS，改完需要重新构建镜像。

## 验证

```sh
kubectl --context ratus-dev-admin -n ratus rollout status deploy/maohaizi
kubectl --context ratus-dev-admin -n ratus exec deploy/maohaizi -c app -- \
  node -e "fetch('http://127.0.0.1:3000/channel/maohaizi/api/health').then(async r=>{const h=await r.json();console.log(h);if(!r.ok||!h.ok||h.database!=='/data/maohaizi.sqlite')process.exit(1)})"
```

公网首页预期返回 200，健康接口预期返回 404。

```sh
curl -sSL -o /dev/null -w '%{http_code}\n' https://app.ratus.ai/channel/maohaizi
curl -sS -o /dev/null -w '%{http_code}\n' https://app.ratus.ai/channel/maohaizi/api/health
```

在浏览器确认首页静态资源加载成功，再用测试数据走一遍自查、保存行程、手账读取和统计。
首次发布验收时，重建 Pod 后确认同一条行程仍然存在。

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
