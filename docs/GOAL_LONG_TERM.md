# YKA Protocol Core — 長期計画

## 目的と変更してはいけない条件

- 目的: YKA Token protocol core のスマートコントラクトを、根拠のある要求と検証可能な受入条件に沿って開発する。README.md と package.json はリポジトリの種別を示すが、具体的な製品要求は定めていない。
- Task Packetに許可済みの `business_id`、`business_activity_id`、`goal_id@revision` はない。事業参照は `none` とし、事業ゴール・顧客・事業定義を推測しない。
- `PURPOSE.md` は `LOOP.md` 由来の自律run運用を記すため、製品要求の代用にしない。設計文書の将来機能を実装済みまたは承認済み要件と扱わない。
- 目的、実行gate、公開権限を変えない。通常のrepo変更は設定済みTAS routeで非draft PRへ渡し、default branchへの直接push、force-push、直接merge、deployはしない。

## Plan ID と計画ノード

| Plan ID | 許可済み事業参照 | 計画ノード | 対象範囲 |
| --- | --- | --- | --- |
| YKA-P-001 | none | 実装対象と受入根拠を特定し、選定済みの挙動だけを変更する | `contracts/`, `test/`, `docs/architecture/`, `.github/workflows/` |

Plan IDは `yka_protocol_core` 内で安定して使う。目的・権限・要求の根拠、Workの受入/失敗、計画scope内の新証拠による前提崩れ、共通契約変更、参照欠落/重複があった場合に限り計画を再評価する。HEAD、文言、時刻だけではIDを変えない。

## 到達状態と依存

| 段階 | 利用者が得る成果 | 必要な証拠 | 依存と次へ進む条件 |
| --- | --- | --- | --- |
| MS-001 | 実装能力・受入根拠・テストを照合した決定可能な候補 | コード/テスト/文書の対象パス付き対応、未確認事項、根拠付き選択肢と推奨 | [YKA-W001](MILESTONES.md#work-yka-w001) を受け入れ、必要な正式判断または判断準備へ進む |
| MS-002 | 選ぶ製品挙動と検証可能な受入条件 | W001の対応表、必要な正式判断、同一公開commit上のready successor | 選択と根拠を記録し、具体的な後続WorkをGOALから一意に指す |

依存順は MS-001 → MS-002。現行Workの状態と証拠は [MILESTONES](MILESTONES.md)、短期の優先順位は [ORDER](../ORDER.md)、単一の実行pointerは [GOAL](GOAL.md)、手順は [DOT](DOT.md) が持つ。コード機能の追加・削除は製品挙動が根拠付きで選定されるまで行わない。

## 現在の根拠と再評価条件

- `contracts/YKAToken.sol` と対応するテストは複数の能力を実装・検証するが、どれを製品要求として採るかは別途確定が必要。
- `docs/architecture/security.md` はpause/admin機能を記す一方、現行 `YKAToken.sol` に対応実装がない。設計記述だけで要求や欠陥とは判定しない。
- 既存の要求、正式な所有者判断、実装/テスト/設計間の新たな不一致、Work受入/失敗、計画対象の共通契約変更が確認されたら該当する計画ノードを見直す。新しい根拠がなければ同じ未確定事項を再調査しない。
