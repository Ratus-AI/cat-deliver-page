# 触发 dev 发布

代码已推送，`main` 与 `dev` 指向同一提交。

## 前置（必须已存在，否则发布会停在检查阶段）

- 共享 ALB 已增加 `/channel/maohaizi` 路径，TargetGroupBinding `maohaizi-public` 已创建
- StorageClass `maohaizi-ebs-retain` 已创建（或改 `deploy/k8s/maohaizi.yaml` 复用现有 class）
- `ratus` namespace：`ratus-pull` 镜像拉取 Secret 存在、readiness-gate 注入 label 已开
- GitHub 仓库 `Ratus-AI/cat-deliver-page` 的 `dev` Environment：`HARBOR_USER` / `HARBOR_TOKEN`
- `dev-github-deployer` OIDC 信任覆盖本仓库

## 触发方式

GitHub 网页：

1. https://github.com/Ratus-AI/cat-deliver-page/actions/workflows/deploy-dev.yml
2. 右上角 **Run workflow**
3. Branch 选 **dev**
4. 点 **Run workflow**

命令行（需要 gh 登录且有 workflow 权限）：

```bash
gh workflow run deploy-dev.yml --ref dev --repo Ratus-AI/cat-deliver-page
gh run watch --repo Ratus-AI/cat-deliver-page
```

流水线内容：`pnpm install --frozen-lockfile` → `npm test` → 子路径构建
→ 构建并推送 `harbor.office.us.ratus.ai/ratus/maohaizi:<git-sha>`（linux/amd64）
→ GitHub OIDC 连 `dev-eks` → 检查前置资源 → `kubectl apply` → 等 rollout 和 ALB readiness gate
→ 容器内校验 `/channel/maohaizi/api/health`。

PR 和 push 到 `dev` 只跑检查，不发布。

## 发布后自检

```bash
curl -s https://app.ratus.ai/channel/maohaizi/api/health
curl -s -o /dev/null -w '%{http_code}\n' https://app.ratus.ai/channel/maohaizi/
```

期望：health 返回 `ok:true` 且 `database=/data/maohaizi.sqlite`；首页 200。

再实际走一遍：自查 → 保存行程 → 手账读取 → 统计页有数据 → 重启 Pod 后数据仍在。

## 回滚

```bash
kubectl -n ratus rollout undo deploy/maohaizi
```
