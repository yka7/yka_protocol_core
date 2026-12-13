# LLM Wiki

長期圧縮コンテキスト。原則: contracts `llm-wiki-discipline`（手本: defuddle
`docs/llm-wiki/`）。正本を複製せず、検証済み知識を出典付きで圧縮する。

## Verified Knowledge

- 成果物: Yka Protocol Core スマートコントラクト（Hardhat + OpenZeppelin + forge-std 構成の Ethereum 系開発環境）。（出典: README.md、hardhat.config.ts、contracts/）
- CI 契約: GitHub Actions 2本。`hardhat.yml` = lint/compile/test。Amoy デプロイは `workflow_dispatch` で main を選んだときだけ走る独立 release job（`PRIVATE_KEY` と `INITIAL_OWNER` が必要）。`test.yml` = coverage ＋ PR コメント（`pull-requests: write` 権限・`continue-on-error`）。（出典: .github/workflows/hardhat.yml、.github/workflows/test.yml、docs/development/ci-root-cause.md）
- 実装確認: `contracts/YKAToken.sol` はERC-20/permit/burn/votes、Ownable2Step、UUPS、batch transferを実装し、対応テストは `test/core/YKAToken.batch.test.ts` と `test/core/batchTransfer.test.ts` にある。一方 `docs/architecture/security.md` のpause/admin記述は同コントラクトの実装証拠ではない。設計文書を現行要件と同一視せず、根拠対応は [GOAL_PLAN](../GOAL_PLAN.md) のYKA-P-001で確認する。（出典: contracts/YKAToken.sol、test/core/*、docs/architecture/security.md、2026-12-13）
