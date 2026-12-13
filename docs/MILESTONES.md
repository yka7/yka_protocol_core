# YKA Protocol Core — マイルストーンと小作業

<!-- BEGIN: GENERATED -->

計画基準: 2026-12-13 (Asia/Tokyo) / `d4eb3708785f86eff6507b87922badd52dc4876f`。長期方針: [GOAL_PLAN](GOAL_PLAN.md)。実装・受入正本: `contracts/`, `test/`, `docs/architecture/`, `.github/workflows/`。専任ワーカー: [DOT](DOT.md)。Readiness attempt: 2。前回のno-changeを繰り返さず、今回の基準版にはなかったGOAL/MILESTONES/DOTの入口を作り、一意なready Workへの機械解決を可能にする。

## 構造と実行する範囲

Solidity実装は `contracts/`、実行可能な振る舞いの証拠は `test/`、設計記述は `docs/architecture/` と `docs/test/`、CI条件は `.github/workflows/`。この段階のWorkは要求根拠を照合する文書作業で、実装・デプロイ・運転確認は含まない。既存LOOP、TAS dispatch、host/budget/global pause状態を変更しない。

## Plan ID と Work ID

|Plan ID|計画ノード|Work IDs|
|---|---|---|
|YKA-P-001|[製品の受入根拠を確定し、選定済み挙動を検証可能にする](GOAL_PLAN.md#事業ゴールと計画idの対応)|YKA-W001, YKA-W002|

## マイルストーン

|ID|利用者が得る能力・成果|対象WP|完了ゲート|標準作業枠|
|---|---|---|---|---|
|MS-001|実装・テスト・設計資料を根拠付きで比較し、製品受入対象を決められる|YKA-W001|事実/不明/提案が区別された対応表と選択肢・推奨を完成し、後続WPを具体化|約30分|
|MS-002|選ぶべき製品挙動と受入条件を確定し、次のWorkを実行可能にする|YKA-W002|判断根拠を記録し、同一公開commitで具体的なready successorとGOAL pointerを更新する|約30分|

依存: `YKA-W001 → YKA-W002`。独立作業は今回特定されていない。標準枠の和は暦時間保証ではなく、レビュー・CI等の外部待ちは別計上。

## MS-001: 製品受入根拠を特定する

Outcome: YKA Protocol Coreの実装能力と、その利用者価値を決める受入根拠を照合した決定資料。
Acceptance: 既存の実装・テスト・設計記述が出典付きで対応し、未確認の要求は事実と区別され、必要な判断と推奨が示されている。
Evidence: pending (YKA-W001の成果物は未作成)。
Status: in_progress
Next Work: YKA-W001。

### Work YKA-W001
Status: ready
Task: Plan Ref: YKA-P-001。`contracts/YKAToken.sol`, `contracts/YKAGovernance*.sol`, 対応する `test/` と `docs/architecture/` を照合し、実装/テスト/設計主張/未確認の要求を分けた受入対応表と、最大3つの実行可能な選択肢・推奨・必要な判断を `docs/architecture/` の一資料へまとめる。
Acceptance: 対応表の全記述に対象パスがあり、コード/テストの事実と要求上の判断が混同されず、選択肢に依存・検証根拠がある。決定または正式レビュー結果が得られた場合は、同じ変更で次の一件を具体的なready Workとして記載し `docs/GOAL.md` の単一ポインタを移す。判断待ちなら理由と解除条件を記録し、readiness用の具体的decision-preparation Workをreadyに保つ。

## MS-002: 製品挙動の選択を確定する

Outcome: YKA protocol coreで次に実装する挙動と、その受入条件を決められる。
Acceptance: 必要な正式Jinno reviewの判断、またはレビュー不要とする根拠付き判断が記録され、次の変更の対象・Task・検証可能なAcceptanceを持つWorkがreadyで追加され、GOALのNext Actionがそれを指す。
Evidence: pending (YKA-W001の根拠付き選定が前提)。
Status: planned
Depends on: YKA-W001の受入済み成果と、必要な所有者判断。

### Work YKA-W002
Status: waiting (YKA-W001の対応表と要求選択を待つ)
Task: Plan Ref: YKA-P-001。YKA-W001の対応表から次に実装する一つの製品挙動とAcceptanceを確定する。判断が必要なら既存の正式Jinno review経路へ根拠・限定選択肢・推奨を渡して結果を記録する。
Acceptance: 選択と根拠または正式判断が記録され、次の実装Workに具体的な対象・Task・検証可能なAcceptanceがあり、同一公開commitでそのWorkだけがreadyとなりGOALのNext Actionがそこへ解決する。

## 完了と再計画

- Work IDは同一成果の再試行・文言修正で維持する。plan keyと範囲内の証拠が変わらなければ他の計画を再分析しない。
- W001は仕様根拠の照合成果。W001受入後、YKA-W002を選択/判断を解決するready Workにし、GOAL pointerを同じ公開commitで移す。W002はその時点で具体的な実装Workを作るための最終判断Work。
- 受入済みの出力・実行証拠は再利用する。調査結果・runtime状態・rawログをこの計画へ日誌として追記しない。
- YKA-W001完了時は具体的な後続Workまたは根拠付きdecision-preparation WorkをreadyにしてGOAL pointerを同じ公開commit内で移す。未確定の要求を実装Workのready理由にしない。

<!-- END: GENERATED -->
<!-- BEGIN: HUMAN -->
<!-- END: HUMAN -->
