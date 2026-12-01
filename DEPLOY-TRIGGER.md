# 触发 dev 发布

首次发布先完成 [部署前置](DEPLOYMENT.md#首次准备infra-侧)，包括共享 ALB、
StorageClass、Service、TargetGroupBinding 和 Harbor 凭据。

## 触发方式

1. 打开 [Dev checks and deployment](https://github.com/Ratus-AI/cat-deliver-page/actions/workflows/deploy-dev.yml)。
2. 右上角 **Run workflow**
3. Branch 选 **dev**
4. 点 **Run workflow**

命令行（需要 gh 登录且有 workflow 权限）：

```bash
gh workflow run deploy-dev.yml --ref dev --repo Ratus-AI/cat-deliver-page
gh run watch --repo Ratus-AI/cat-deliver-page
```

PR 和 push 到 `dev` 只触发检查。手动发布会在推送镜像前检查 EKS 前置资源。

## 发布后自检

公网首页应返回 200，公网健康接口应返回 404。按 [部署验收](DEPLOYMENT.md#验证)
检查容器内 SQLite 健康、页面、行程保存和 Pod 重建后的数据。

## 回滚

```bash
kubectl --context ratus-dev-admin -n ratus rollout undo deploy/maohaizi
kubectl --context ratus-dev-admin -n ratus rollout status deploy/maohaizi --timeout=8m
```
