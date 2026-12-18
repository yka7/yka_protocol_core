# Repository relations
Repository: yka_protocol_core

## 階層関係（エスカレーション経路）

- 親: business_notes（jinno確定 2026-09-26）
- 根拠: Yka Protocol Core スマートコントラクト（Hardhat+OpenZeppelin）（YKA 名前空間の事業固有技術資産・README 1 行のみで事業内位置づけ未確認）
- 出典: contracts registry `registry/organization/repositories/yka_protocol_core.yaml` の spec.parent（contracts commit ecbc226）。2026-09-26 の一括レビュー表output/repo-parent-review-2026-09-26.md（ローカル output ディレクトリ）を jinno が現状案で承認。

## tas-repository-standard
- Status: confirmed
- Relationship: consumer; this repository consumes the pinned repository-standard-maintenance rollout and commit-guard bundle.
- Responsibility: tas-repository-standard owns shared file roles, applicability and the pinned rollout; yka_protocol_core owns its product goals, work plan, worker procedures and target-specific guard rules.
- Canonical sources: tas-repository-standard:registry/standards.yaml; tas-repository-standard:skills/repository-standard-maintenance/SKILL.md; yka_protocol_core:AGENTS.md; yka_protocol_core:docs/GOAL.md; yka_protocol_core:docs/MILESTONES.md; yka_protocol_core:docs/DOT.md
- Change rule: when the pinned standard or its applicability changes, inspect this repository's AGENTS, GOAL, MILESTONES, DOT and COMMIT_GUARD.json and apply the rollout from its pinned skill.
- Evidence: tas-repository-standard:skills/repository-standard-maintenance/SKILL.md sha256:a74791d3546e22fe64d318a1799b581a39f9695da17199f9d269da772bd43b7e
- Evidence: tas-repository-standard:skills/repository-standard-maintenance/commit_guard.py sha256:6500dd9caaecc17fcde89e5e433167c8645f0e13fd98c88f68a4e4da9c2e16ce
- Evidence: tas-repository-standard:skills/repository-standard-maintenance/commit_guard.baseline.json sha256:1cec5cdfd129803b67e5e68cdadb16680c859c15e2735f8e5a0931d8b026da23
- Evidence: yka_protocol_core:docs/DOT.md sha256:440079126d2267c2d3c4b94e3694787a7591bf7b358bf1739b2db4c67798a08b
- Evidence: yka_protocol_core:docs/GOAL.md sha256:3fdc2b63afd7f75b1b5b1d69720f4bcf00ee9e8741b9cfd8be81385a33a10baf
- Evidence: yka_protocol_core:docs/MILESTONES.md sha256:d0f75f4810b711ad593f62b623ac8758b5b0166cc029a09dedb28682bb70951b
