# YKA Protocol Core — 短期計画

長期の目的・依存・再評価条件は [docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md) を参照する。Workの状態とAcceptanceは [docs/MILESTONES.md](docs/MILESTONES.md) が正本。

## 優先順位

1. **YKA-P-001 / MS-001 — YKA-W001:** 実装、テスト、設計記述の対応を出典付きで整理し、未確認要求と判断事項を分離する。現行のGOAL pointerが指す唯一のready Work。
2. **MS-002:** W001の受入後、製品挙動の選択または必要な正式判断を解決し、根拠付きの次Workを同一公開commit上でreadyにする。W001の証拠が得られるまで着手しない。

## 実行制約

- Plan ID `YKA-P-001` と既存Work IDを維持する。製品要求、事業参照、所有者判断を作らない。
- 対象はready Workと受入に必要な差分に限る。実装/テストの証拠、設計記述、CI条件を混同しない。
- host、budget、global pause、既存driverのgateを変更・迂回せず、LOOPを置き換えたりDotを自動起動したりしない。
- 通常のrepo変更は設定済みTAS routeへ非draft PRで渡す。直接merge、default branchへの直接push、force-push、deployは行わない。
