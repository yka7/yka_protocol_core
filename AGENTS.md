# AGENTS.md — yka_protocol_core

> このファイルは **tas-autopilot** が kind=`product`（product）向けに自動生成した**運用規約の種**です。
> 憲法・存在意義（`SYSTEM_CONSTITUTION.md` / `PURPOSE.md`）の**下位**。矛盾時は上位が優先され、本ファイルが修正されます。
> 生成後は自由に編集してください（**再生成は行われません** — AGENTS.md が存在すれば上書きしません）。
> 生成元: `tas_autopilot/templates/agents_md/product.md.j2`

優先順位: `SYSTEM_CONSTITUTION.md` > `PURPOSE.md` > `adr/ADR-*.md` > `AGENTS.md`。

---

## §1 最優先ルール —— 作業成果を設定済みTAS routeへ届ける

作業ツリーと index は**共有資源**です。バックグラウンドの driver / make-run / subagent が**同時に commit し得る**前提で動きます。

1. **変更ファイルだけをstage**。`git add <自作業ファイル>` のみ。`git add -A` / `git add .` は**禁止**（他エージェントの in-flight 作業を巻き込む）。
2. **作業を保存して検証**。変更したファイルと必要な受入確認だけをcommit前に確かめ、Conventional Commitでcommitする。
3. **設定済みrouteでPR handoff**。通常のrepo変更はtopic branchをpublishし、`gh pr create` で非draft PRを既存TAS merge scopeへ渡す。default branchへ直接pushせず、force-push・直接mergeもしない。taskが即時mergeを明示した場合だけ既存TAS routeに従う。
4. **作業側の完了** = 必要な確認を終え、非draft PRが既存TAS merge scopeに入った状態。local commitやclean worktreeだけでは完了ではない。merge完了は通常待たない。

### sweep（`make-run`）の実態 —— 未 commit 放置は吸収される

バックグラウンドの `make-run` が未 commit 残差を一括回収する場合があります。汎用 catch-all メッセージで**自作業と無関係のファイルも混載**され得ます。未 commit 放置で他作業を巻き込まないよう、pathを分けてstageし、自分の変更を独立commitしてから設定済みTAS routeへ渡してください。

---

## §2 フルオート同時開発環境の実態と協調

- **driver**: `goaldev` がゴールを選択・駆動し、`docs/GOAL.md` を更新します。
- **sweep**: `make-run` が未 commit 残差を回収（§1）。
- **subagent**: 個別 feature を担う実装エージェントが `subagent-<Role>-*` ブランチで稼働します。

### 協調エチケット

- **driver の live 管理ドキュメントを直接編集しない**（`docs/GOAL.md` / `docs/GOAL_PLAN.md` / `docs/MEMO.txt` は driver がサイクル中に書き換えます）。意思表示は signal 経由。
- **mid-edit 変更の再検出**。編集中にファイルが他エージェントに変更されたら、commit 直前に `git diff` / `git status` で検出。Edit が "file modified mid-edit" で失敗したら**再 Read してから再適用**（古い内容で上書きしない）。
- **役割分担**。並行 dev エージェントが個別 feature 実装を担い、あなたは全体計画・アーキテクチャ・横断修正・文書を担います。各作業の完了条件は§1のPR handoffです。
- **driver 稼働ブランチから `checkout` で退避しない**。退避が必要なら `git worktree` で隔離。

---

## §3 検証ゲート

CI の有無・実コマンドは `README.md` / `Makefile` で確認してください（リポ固有）。標準的なゲート:

```bash
npm test           # Hardhat test/*.test.ts
npm run lint       # Solhint contracts/**/*.sol
npm run compile    # Hardhat compile
```

各コマンドの正本は `package.json`。変更範囲に応じて必要な検証だけを実行し、文書限定の変更で製品suiteを再実行しない。

### 検証規律

- **e2e と lint/test は並行しない**（ブラウザ/プロセスが CPU 枯渇し timeout flake）。順次・分離。
- **全量回帰は serial**（`--workers=1` 相当）。
- **exit code を信じない**。"completed (exit code 0)" が実出力と乖離することがあります。**出力を必ず読み**、passed/failed 件数を確認。
- **fresh HEAD で再検証**。final review は commit 時の「緑」主張を現 invocation で独立再実行して裏取る。

---

## §4 runtime vs seed（何を commit するか）

`.gitignore` が runtime artifact を commit 対象から除外します。原則: **生成された構造情報・ソース・seed 設定は commit、実行ごとに変わる runtime 出力は commit しない**。詳細は `.gitignore` の tas-autopilot repo-standard 管理ブロックを参照（repo-standard 機能が維持）。

---

## §5 commit 規約

**Conventional Commits + scope**。実測の scope は `git log --oneline -20` で確認してください。1 commit = 1 關心事。

---

## §6 既知の落とし穴（リポ固有・追記せよ）

- この節は**空欄の種**です。リポジトリで実際に踏んだ gotcha（環境・依存・実行時の罠）を追記してください。
- `git add -A` 禁止（§1）。runtime artifact や他エージェントの in-flight を巻き込む。
- driver 管理ファイルを直接編集しない（§2）。
- **Amoy deploy gate**: 品質ゲートは lint / compile / test。`Deploy to Amoy` は `workflow_dispatch` で `main` を選んだ手動実行だけで、`PRIVATE_KEY` と `INITIAL_OWNER` secret が必要。通常の push/PR では実行しない。
- **`GITHUB_TOKEN` の既定権限は `read`**: `default_workflow_permissions` が `read` のため、PR にコメントを投稿する workflow は `permissions: pull-requests: write` を明示しない限り "Resource not accessible by integration" で失敗する。
- **ignition のパラメータ**: `m.getParameter(name)` に既定値が無いパラメータはデプロイ時に必ず値を渡す必要がある（`IGN725`）。`scripts/deploy.ts` は `INITIAL_OWNER` があればそれを使用し、無ければ `PRIVATE_KEY` から導出したアドレスを使う。
- **Amoy 公開RPC**: `https://rpc-amoy.polygon.technology` は解決不能（DNS NXDOMAIN）。既定値 `https://polygon-amoy-bor-rpc.publicnode.com` は 2026-12-11 に HTTP 200 / chainId `0x13882` を返すことを確認。

---

## §7 報告

- **日本語で**報告する。
- 完了基準を明示: 「何を変更したか・実施した検証結果・PR handoff状況・残課題」。
- 非draft PRが既存TAS merge scopeに入ったことを確認してから通常作業を完了報告する（§1）。

- 共通運用の仕組みへの接続
  - 共通の適用条件は [tas-repository-standard の標準カタログ](https://github.com/jinno0/tas-repository-standard/blob/main/registry/standards.yaml) と [`repository-standard-maintenance` skill](https://github.com/jinno0/tas-repository-standard/blob/main/skills/repository-standard-maintenance/SKILL.md) を参照する。共通ルール本文をここへ複製しない。
  - 共通契約は [task-outcome-acceptance](https://github.com/jinno0/contracts/blob/main/registry/principles/task-outcome-acceptance.yaml) と [tas-fleet-scope](https://github.com/jinno0/contracts/blob/main/registry/principles/tas-fleet-scope.yaml) に従う。
  - リポ固有の作業手順は [LOOP.md](LOOP.md)、次の成果と受入状態は [GOAL](docs/GOAL.md) / [MILESTONES](docs/MILESTONES.md)、専任worker手順は [DOT](docs/DOT.md) を正本とする。
