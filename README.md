# proworks

React・TypeScript・Three.jsで実装したヒーローとランディングページ、既存のサイト登録内容につながる制作実績一覧です。`site/index.html` の101件を共通データとして読み込み、カテゴリー別の件数・一覧・作品詳細を接続しています。

ランディングページを `site/proworks/`、実績一覧の入口を `site/works/index.html`、お問い合わせを `site/contact/index.html` に出力します。既存の作品詳細と画像はそのまま利用します。元の一覧ページのヘッダーにも、新しいヒーローへの「proworks」リンクを追加しています。

## 起動

```powershell
npm.cmd install
npm.cmd run dev
```

開発URL: http://localhost:5173/

実績一覧: http://localhost:5173/works/ 。11個のカテゴリーボタンから絞り込み済みの一覧に移動できます。開発中も作品詳細・画像を同じサーバーから配信します。

```powershell
npm.cmd run build
npm.cmd run preview
```

既存の静的サーバーを利用する場合は `node server.mjs` を実行し、http://localhost:8080/proworks/ を開いてください。

実績一覧は http://localhost:8080/works/ です。ビルド時に一覧のHTMLも生成するため、カテゴリーのURLを直接開いたり再読み込みしたりできます。

## 組み込み

入口は `src/components/Hero.tsx`。CSSは `src/styles.css` と `src/fonts.css`、フォントは `public/fonts/` にあります。Next.jsに移す場合はCSSをルートレイアウトで読み込み、フォントを同じ公開パスへコピーしてください。Heroはクライアントコンポーネントです。

`virtual:site-registry` はViteのデータアダプターです。Next.jsへの移植時は `src/data/registry.ts` のこのimportを、CMSの取得結果または静的JSONに置き換えてください。

```tsx
import { Hero } from './components/Hero';
import { workCategories } from './data/categories';

const categories = workCategories.map(category => ({
  ...category,
  count: cmsCounts[category.id],
}));

<Hero
  categories={categories}
  acceptingInquiries={true}
  isNavigating={false}
/>
```

- 件数の初期値は既存の登録内容から計算します。`src/data/registry.ts` でカテゴリーへの所属を管理し、同じ絞り込み結果をヒーローと一覧で使用します。CMSを使用する場合は上記の `categories` プロパティで上書きできます。
- Viteプラグイン `scripts/registry-plugin.ts` が登録内容を読み込み、開発中の更新を反映します。登録済みの詳細ページと画像の存在も読み込み時に検証します。
- `/contact` はメールとChatworkの直接連絡ページ、`#concept` は制作の流れへ移動します。`/works/` とカテゴリーの絞り込み・検索・作品詳細への遷移も実装済みです。
- SPAのページ遷移開始時に `isNavigating` を `true` にすると描画を停止できます。通常のリンク遷移、タブ非表示、画面外、アンマウントにも対応しています。
- 形状の生成・面積に応じた粒子サンプリングは `src/three/shapes.ts`、共通の曲面・チューブ生成は `sculpture.ts`、花は `flora.ts`、蝶は `butterfly.ts`、馬の連続した筋肉・骨格の等値面は `horse.ts`、扇・心・富士は `ornaments.ts` に分離しています。
- 表示する造形はすべて `THREE.Points` です。デスクトップは110,000点、小さい画面は55,000点。曲面データは粒子の位置・色・法線・関節領域をサンプリングするためだけに使用し、面や画像として描画しません。点の芯だけが深度を書き込む事前パスで、奥の粒子が手前の花弁や翅の模様を白くつぶすことを防いでいます。
- 桜は切れ込みのある反った花弁・細かな葉脈・52本のしべと金色の葯、薔薇は `rose.ts` の6層32枚の丸い花弁・3枚の巻いた蕾・閉じた花芯・葉柄につながる葉を造形しています。`flower-lighting.ts` が花弁同士の柔らかな影を生成時に焼き込み、見える花弁を優先して粒子を配置します。桜は花弁ごとに風を受け、薔薇は内側から時間差でゆっくり開閉します。蝶の翅は厚みを保った剛体回転にし、扇の房は正しい範囲のsmoothstepで動かします。
- `motion.ts` で、桜の花弁と落ちる花びら、蝶の羽ばたき、薔薇の開閉と葉の揺れ、馬の関節・たてがみ・尾、扇の蝶番と房、二段階の鼓動、富士の吹雪と日輪をそれぞれ動かしています。動きを減らす設定では保持中の形状変形を止めます。
- 馬の後脚は `horse-rig.ts` の左右別の股関節・膝・飛節を造形とアニメーションで共有します。曲げた初期姿勢の角度を補正し、骨に沿ったウェイトで両脚を交互に伸展・屈曲させます。GPUテストは1歩分の全周期で両膝と飛節の可動域・骨長・蹄の移動を確認します。`node scripts/capture-horse.mjs` で4段階の姿勢とモバイル表示を `artifacts/horse/` に保存できます。
- 通常は形成3.4秒・保持8秒・拡散2.5秒・砂嵐1.1秒のサイクルです。切り替えを連打しても砂嵐の途中で粒子をリセットせず、最後に選んだ形を形成します。風の座標系・粒子ID・時刻を全形状で共有し、切り替え境界での位置の飛びを防いでいます。密度は `settings.ts` で管理します。
- GLSLは `src/three/shaders.ts`、描画とリソース管理は `src/three/scene.ts` にあります。全モデルはコードで生成し、外部モデルや画像の読み込みには依存しません。
- Google Fontsの4書体をローカル配信しています。Oswaldは参考画像に合わせたランディングページの英字見出しに使用します。利用文字を追加する際は `node scripts/prepare-fonts.mjs` で文字サブセットを再生成できます。各書体のSIL Open Font Licenseを `public/fonts/` に同梱しています。
- シンプレックスノイズはAshima Arts / Ian McEwanのMITライセンス実装を使用しています。ライセンス文は `THIRD_PARTY_NOTICES.md` を参照してください。

## 確認

今回の対象範囲・修正内容・未解決APIは [サイト検査結果](docs/site-audit.md) にまとめています。

画像とローカル参照の一括検査は、開発サーバーを起動してから以下で実行できます。結果は `artifacts/site-audit/` に保存します。

```powershell
npm.cmd run audit:site
npm.cmd run audit:images
npm.cmd run audit:browser
```

`audit:site` はHTML・CSS・JS・SVGのローカル参照、モジュールの依存先と画像形式を検査します。`audit:images` は全画像をChromeでデコードし、全HTMLページのHTTP応答も確認します。`audit:browser -- --all` は全ページの実行エラー・画像表示・スマートフォン幅を検査します。`--origin=http://localhost:8080` で静的サーバーも対象にできます。静的サーバーで画像を検査する際は `--public-base=/proworks` も指定してください。

作品内の公開一覧APIは取得時のJSONをローカル配信しています。ログイン・予約・注文など、元サイトのバックエンドを必要とする処理は、この静的プロジェクトには含まれていません。

```powershell
npm.cmd run check
npm.cmd run test:e2e
```

E2EはWindowsのChromeを使用します。別環境では `playwright.config.ts` の `executablePath` を変更するか、PlaywrightのChromiumをインストールし、この指定を削除してください。

実WebGLの初期化、7種類の点群の数値検証、面を描いていないこと、形状選択、JST時計、画面外での描画停止と復帰、モバイルの粒子数・配置・メニュー・キーボードフォーカス、WebGL失敗時の操作、動きを減らす設定を確認します。`particle-motion.spec.ts` は実際の頂点シェーダーをGPUのTransform Feedbackで実行し、全7形状の動き・扇の開閉・二段階の鼓動・蝶の羽ばたき・脚の関節運動・砂嵐の移動・形状の切り替え境界で位置が一致することを検証します。実績一覧についても開発・本番の両方で遷移を確認します。

`node scripts/capture-particles.mjs` で全形状、扇の開閉、拡散・砂嵐・再形成、デスクトップ・モバイルの画像を `artifacts/particles/` に保存できます。開発中だけ使用できる `proworks:preview` イベントを利用し、時刻と段階を固定して確認します。本番出力にはこのイベントは含まれません。

`node scripts/capture-flowers.mjs` は桜と薔薇の静止画・風による変形・拡散・モバイル表示を `artifacts/flowers/` に保存します。`flower-lighting.spec.ts` では重なった花弁の影と、自分の面を誤って暗くしないことを検証します。

## ランディングページ

ヒーローの後に、提供された10枚の画面の順で「10の開発領域・選ばれる理由・サービス・料金・制作例・お客様の声・FAQ・プロフィール・ご相談・案内とフッター」を配置します。実装は `src/components/landing/`、共通スタイルは `src/landing.css`、参考画像02〜10のスタイルは `src/landing-reference.css`、編集用データは `src/data/landing.ts` にあります。内容の出典と方針は `docs/landing-content.md` を参照してください。

USER VOICEは企業・個人を交互に並べた横1列が自動で流れます。14件それぞれに異なるサンプルコメントと丸型の写真アバターを配置しています。マウスを重ねても流れ続け、停止ボタン・キーボード・タッチ操作、動きを減らす設定に対応しています。実際の評価コメントの登録方法と掲載方針は [docs/customer-voices.md](docs/customer-voices.md) を参照してください。

料金は案件ごとのお見積りです。お客様の声は架空のサンプルとして明記し、写真は「ぱくたそ」のイメージ素材を使用しています。写真ごとの出典と利用条件は `docs/customer-voice-photos.json` に記録しています。参考画面の他社料金・会社情報・人物写真・評価は流用していません。連絡先は提供された元プロジェクトのものです。プロフィールと右下の相談案内には、新規生成したオリジナルの男性キャラクターを使用しています。元のプロフィール写真は公開素材から削除しました。生成プロンプトと素材の場所は `docs/character-asset.md` に記録しています。

ヒーローと「WHAT’S YOUR CONCERN」の間に、公式の技術ロゴを含む28ブロックを2列で配置しています。両列は逆方向に流れ、停止・再生、キーボード、タッチ操作、動きを減らす設定に対応します。ロゴの出典と技術選定の資料は `docs/technology-stack.md`、実装は `src/components/landing/TechnologyStack.tsx` です。

プロフィールは、個人で活動するエンジニアとして「ABOUT ME」に変更しています。お客様の声は `src/data/customer-voices.ts` に個人7件・企業7件のサンプルを用意しています。実際の感想に置き換える際は写真素材を外し、氏名・社名・連絡先・所在地などを含めずに匿名で掲載します。

`node scripts/capture-technology.mjs` で冒頭・技術スタック・セクション間のつながり・個人プロフィール・お客様の声を、デスクトップとモバイルで `artifacts/technology/` に保存できます。

サービスカードの写真・立体イラストも専用に生成した装飾素材です。実績や社内の写真としては扱いません。各素材の場所とプロンプトは `docs/service-assets.md` に記録しています。

`/contact` はお問い合わせフォームを設けず、メール（pikachu.business107@gmail.com）とChatwork（ID: pikachu107）へのリンクを表示します。

`node scripts/capture-landing.mjs` で全セクションとモバイル表示を `artifacts/landing/` に保存できます。`landing.spec.ts` は順序・10項目の選択・サービス詳細・見積り構成例・FAQ・リンク・モバイルのはみ出し・お問い合わせの実動作を確認します。

開発領域セクションのスタイルは `src/concerns.css` に分離しています。内容を保ったまま、大きな英字見出し・中央の白い円・左右5項目の帯・オレンジの警告マーク・同心円を参考画像に合わせています。`node scripts/capture-concerns.mjs` で参考画像と同じ1253×868pxの画面と、390px・320px幅の比較画像を `artifacts/concerns/` に保存できます。

制作例と実績一覧のスクロール画像は、既存の71本のAPNGをホバー時に読み込んで再生します。マウスを離すと元のカバーへ戻り、再ホバーで先頭から再生します。キーボードフォーカスにも対応し、動きを減らす設定では静止画を維持します。共通実装は `src/components/ProjectPreview.tsx`、検証は `tests/project-preview.spec.ts` です。
