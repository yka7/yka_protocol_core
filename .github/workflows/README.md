# GitHub Workflows

このディレクトリには、YKA Protocol Coreで使用されるGitHub Actionsワークフローが含まれています。

## ワークフロー概要

### 1. Hardhat CI (`hardhat.yml`)

コントラクトのビルド、検証、デプロイメントを管理するワークフロー

**主な責務:**
- Solidityコントラクトのコンパイル
- リンター実行による静的解析
- テストネットへのデプロイ（`workflow_dispatch` から main を選んだ手動実行のみ）
- 環境変数と秘密情報の管理

**実行タイミング:**
- mainブランチへのプッシュ
- プルリクエスト作成時
- 手動ディスパッチ（`deploy-amoy` ジョブのみ。main ブランチ限定）

**Amoy デプロイ:**
デプロイはリリース操作であり CI の合否判定には含めない。`workflow_dispatch` で main を選び、`PRIVATE_KEY` と `INITIAL_OWNER` secret が設定された場合だけ実行する。`AMOY_RPC_URL` が未設定なら `hardhat.config.ts` の検証済み公開 RPC 既定値を使う。

PR と通常の main push ではデプロイジョブを実行しない。デプロイ設定の詳細は `docs/development/ci-root-cause.md` を参照。

### 2. Test CI (`test.yml`)

テスト実行と品質メトリクス管理を担当するワークフロー

**主な責務:**
- ユニットテストの実行
- カバレッジレポートの生成
- Codecovへのレポートアップロード
- テスト品質の監視

**実行タイミング:**
- mainブランチへのプッシュ
- プルリクエスト作成時

**必要な GITHUB_TOKEN 権限（2026-11-11 修正）:**
カバレッジコメント投稿 (`marocchino/sticky-pull-request-comment`) は `pull-requests: write` を必要とする。
ワークフローで `permissions: contents: read / pull-requests: write` を明示し、コメントステップは
`continue-on-error: true`（fork PR ではトークンが read-only に降格されコメントが失敗するため、
コメント失敗で PR のチェックを赤くしない）。

## 環境変数

### Hardhat CI で使用する環境変数

| 変数名 | 説明 | 必須 |
|--------|------|------|
| PRIVATE_KEY | デプロイ用ウォレットの秘密鍵（手動デプロイ時） | ✅（手動デプロイ時） |
| INITIAL_OWNER | デプロイ後のトークン所有者（未設定時はCLIでデプロイ者を使用） | ✅（手動デプロイ時） |
| AMOY_RPC_URL | Amoyテストネットのエンドポイント（未設定時は検証済み既定値を使用） | - |
| POLYGON_RPC_URL | Polygonネットワークのエンドポイント | ✅ |
| POLYGONSCAN_API_KEY | PolygonScan API キー | ✅ |
| INITIAL_SUPPLY | 初期供給量 | ✅ |
| MAX_SUPPLY | 最大供給量 | ✅ |
| AIRDROP_AMOUNT | エアドロップ量 | ✅ |
| REPORT_GAS | ガスレポート有効化フラグ | - |
| COINMARKETCAP_API_KEY | CoinMarketCap API キー | - |

> 2026-11-11 実測: 当該リポジトリに設定されている secret は `CODECOV_TOKEN` / `MUMBAI_RPC_URL` /
> `POLYGONSCAN_API_KEY` / `POLYGON_RPC_URL` / `PRIVATE_KEY` のみ。
> 現行の手動 deploy job には `PRIVATE_KEY` と `INITIAL_OWNER` が必要。
> `AMOY_RPC_URL` は未設定時に検証済み公開 endpoint を使う（詳細は `docs/development/ci-root-cause.md`）。

### Test CI で使用する環境変数

| 変数名 | 説明 | 必須 |
|--------|------|------|
| CODECOV_TOKEN | Codecovアップロード用トークン | ✅ |

## ワークフロー実行の順序

1. プルリクエスト作成時:
   1. Test CIが実行され、テストとカバレッジチェック
   2. Hardhat CIが実行され、コントラクトの検証

2. mainブランチへのマージ時:
   1. Test CIによるテスト実行
   2. Hardhat CIによるlint・コンパイル・テスト

3. Amoyへの手動デプロイ時:
   1. `workflow_dispatch` で `main` を選択
   2. `PRIVATE_KEY` と `INITIAL_OWNER` secret を検証
   3. `npm run deploy:amoy` を実行

## 注意事項

- 秘密情報は必ずGitHub Secretsを使用して管理
- ローカルテスト実行時とCI環境の設定の一貫性を維持
- カバレッジレポートは定期的に確認し、必要に応じて改善
