# GoalDev Log

永続的決定と完了記録を追記する。各エントリに日付と検証を必ず付ける
（原則: contracts `llm-wiki-discipline` の log-is-append-with-correction）。

## 2026-09-26 — llm-wiki スキャフォールド

contracts の llm-wiki-discipline 原則に基づき `docs/llm-wiki/` を新設した。

- **Verification**: 原則 `registry/principles/llm-wiki-discipline.yaml`（contracts リポ commit 3ab5768）。

## 2026-09-26 — 親の確定（jinno確定）

relations.md の親草案を確定版へ訂正した（親: business_notes）。

**Verification**: contracts registry `registry/organization/repositories/yka_protocol_core.yaml` の spec.parent と一致することを確認（contracts commit ecbc226、validate/lint 0 errors 済み）。

## 2026-11-11 — CI 契約の修正（main の赤を解消）

base `main` の CI 失敗（stranded PR #2/#3/#4/#6）の根本原因を查明し、ワークフローを修正した。
Amoy デプロイは main push + `vars.ENABLE_AMOY_DEPLOY=true` のときのみ実行（PR では実行しない）、
PR コメントは `pull-requests: write` 付与 + `continue-on-error` とし、失敗でチェックが赤くならない。

**Verification**: `npm test` → 47 passing（exit 0）。両 workflow の YAML パース成功。実行ログ
（main push 39644178661 / PR 40172316830 / PR 40172316815）とリポジトリ secret 一覧で原因を確認。
CI 自体の緑化は着地後の GitHub 側判定であり本 run では未観測。詳細は
`docs/development/ci-root-cause.md`。

## 2026-12-13 — 製品受入計画のreadinessを追加

YKA-P-001の計画キーを設け、実装・テスト・設計記述の対応を確認するYKA-W001をreadyにした。`YKAToken.sol` の実装にはERC-20系拡張、UUPS、batch transferがある一方、security設計書のpause/admin記述は同ファイルの実装根拠にならない。要求の採択は未確定のため、実装候補を選ぶ前に根拠付きの選択・判断資料を作る。

**Verification**: `contracts/YKAToken.sol`、該当batch test、`docs/architecture/security.md` を読み、`docs/GOAL.md` の単一Workリンクが `docs/MILESTONES.md` のYKA-W001へ解決する構造を確認。docs-only計画作成のため製品suiteは未実行。TAS機械validatorと公開後の結果は未確認。
