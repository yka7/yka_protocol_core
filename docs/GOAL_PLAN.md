# YKA Protocol Core — 長期計画

<!-- BEGIN: GENERATED -->

計画確認日: 2026-12-13 (Asia/Tokyo)。基準: `d4eb3708785f86eff6507b87922badd52dc4876f`。
正本: 本書が計画ノード、[MILESTONES](MILESTONES.md) がWork/受入/状態、[GOAL](GOAL.md) が次のready Work、[DOT](DOT.md) が実行手順を持つ。製品仕様は `contracts/` と対応テスト、CI条件は `.github/workflows/` が実装・受入の証拠。

## 目的と変更してはいけない条件

- 目的: YKA Token protocol core のスマートコントラクトを、根拠のある要求と検証可能な受入条件に沿って開発できる状態にする。根拠は [README](../README.md) と `package.json` の説明。これらは具体的な製品要求を定めていない。
- 今回のTask Packetに `business_id`、`business_activity_id`、`goal_id@revision` は含まれない。事業参照は `none (Task Packetに許可済みIDなし)` とし、事業ゴールや定義本文を推測・転記しない。
- 保護条件: `SYSTEM_CONSTITUTION.md` と `.concept/` は対象版に存在しない。`PURPOSE.md` は `LOOP.md` 由来の自律run運用を記すため、製品要求の代用にしない。目的・権限・実行gateを変えず、未確認の設計文書を製品要件として扱わない。
- 実行・公開: `AUTOMATION.md` と `LOOP.md`、上位Contracts、および当該Task Packetに従う。通常のrepo変更は設定済みTAS routeの非draft PRへ渡す。default branchへの直接push、force-push、merge、deploy、Dotの自動起動は行わない。

## 事業ゴールと計画IDの対応

|Plan ID|Business ID|Goal ID@Revision|Business Activity ID|許可済みTask/Receipt Ref|対象範囲|計画ノード|
|---|---|---|---|---|---|---|
|YKA-P-001|none (Task Packetに許可済みIDなし)|none|none|none|`contracts/`, `test/`, `docs/architecture/`, `.github/workflows/`|実装対象とその受入根拠を特定し、選定済みの挙動だけを変更する|

Plan IDは `yka_protocol_core` 内で安定して使う。計画キーは repository ID + YKA-P-001（事業参照IDなし）。目的または権限の変更、根拠付きの製品要求・所有者判断、当該Workの受入/失敗、計画スコープ内の新証拠による前提崩れ、共通契約変更、または参照欠落/重複があったときだけ再評価する。HEAD・文言・時刻だけではIDを変えない。

## 全体構造と現在地

|実際の経路/責務|コード・契約|実装/受入/運転の状態|証拠と観測日|残る原因|
|---|---|---|---|---|
|ERC-20 token、permit/burn/votes、二段階ownership、UUPS、batch transfer|`contracts/YKAToken.sol`|実装済み。どの振る舞いが現在の製品要求かは未確定|ソースと `test/core/YKAToken.batch.test.ts`, `test/core/batchTransfer.test.ts` を2026-12-13に確認|要求・テスト・設計文書の対応が一つの受入基準に結ばれていない|
|Governance / timelock|`contracts/YKAGovernance.sol`, `contracts/YKAGovernanceImpl.sol`, `contracts/governance/TimelockController.sol`|実装資料・テストは存在。現行の要求との対応は未確定|ファイル一覧、`docs/architecture/contracts.md`、`test/governance/YKAGovernance.test.ts` を2026-12-13に確認|期待する利用者の振る舞いと受入範囲が未確定|
|仕様・テスト・CI|`docs/architecture/`, `docs/test/`, `test/`, `.github/workflows/`|個別の設計記述と自動テストあり。記述の一部は実装に未確認の機能を含む|`docs/architecture/security.md` はpause/admin機能を記述するが `YKAToken.sol` に対応する実装がないことを2026-12-13に確認。workflow条件は `.github/workflows/README.md` が正本|どの資料が受入仕様か、また欠落が設計意図か実装不足かを選ぶ根拠がない|

この段階でコード機能を追加・削除しない。文書にある将来構想や実装未確認の機能を、有効な要求と推定しない。

## 以前の計画から変える判断

|以前の前提・順序|最新の事実|維持/変更/後回し/終了|理由・影響先|
|---|---|---|---|
|計画・GOAL・MILESTONES・DOTが未整備でも現行LOOPから製品Workを選べる|対象版にはこれらの計画入口がなく、今回のTask Packetも製品要件を指定しない。README/`package.json` はリポの種別だけを示す|変更|目的や製品挙動を創作せず、既存実装・テスト・設計記述を根拠付きで照合するreadiness Workを先に置く。過去の2026-12-12 no-change attemptと同じ空状態を再提出しない|

## 到達状態から逆算した段階

|段階|利用者が得る成果|必要な証拠|未達原因・依存|次の実行波に進む条件|
|---|---|---|---|---|
|MS-001|実装済み能力・要求根拠・テストを照合した決定可能な受入候補|コード/テスト/文書の対応表、根拠付きの不一致、選択肢と推奨。参照: [Work YKA-W001](MILESTONES.md#work-yka-w001)|製品要求として何を採るかが未確定|W001の成果に基づき、必要なら既存の正式Jinno review経路で判断を得て、次のWorkをreadyにする|
|MS-002|選ぶべき製品挙動と受入条件を根拠付きで確定し、次の実行可能Workにする|YKA-W001の対応表、必要な正式判断、同一公開commit上のready successor|MS-001の結果。判断が必要なら正式Jinno review|選択が記録され、後続実装Workに具体的なTask/Acceptanceがあり、GOALがそれを指す|

現在の実行波は [MILESTONES](MILESTONES.md) にWork IDで定義する。製品挙動が選定される前の実装内容・Work IDは作らない。選定後は次の公開commitで、対象コードとAcceptanceが確定したWorkを追加する。

<!-- END: GENERATED -->
<!-- BEGIN: HUMAN -->
<!-- END: HUMAN -->
