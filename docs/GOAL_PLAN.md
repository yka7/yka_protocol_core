# YKA Protocol Core — 実行波の調整

長期目的、保護条件、Plan IDの正本は [GOAL_LONG_TERM](GOAL_LONG_TERM.md)。Workの状態とAcceptanceは [MILESTONES](MILESTONES.md)、現在の一件は [GOAL](GOAL.md) を参照する。

## YKA-P-001 の順序

|順|マイルストーン|依存|切替条件|
|---|---|---|---|
|1|MS-001 / YKA-W001: 実装・テスト・設計記述を受入根拠へ対応付ける|なし|対象パス付きの事実/未確認/判断区分、選択肢と推奨がAcceptanceを満たしたら次へ|
|2|MS-002 / YKA-W002: 選ぶ挙動と受入条件を確定する|MS-001の受入済み成果。必要な正式判断|根拠付きの選択または判断を記録し、次の具体的な実装WorkとGOAL pointerを同じ公開commitで更新したら終了|

優先順位はこの依存順で固定する。MS-001の証拠や必要な判断が得られない場合は、同じ内容のWorkを再発行せず、MILESTONESに解除条件を記録する。製品要求や事業参照を推測して順序を飛ばさない。
