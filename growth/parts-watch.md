# BENCHCORE 新製品・価格ウォッチ

CPU・GPUの新製品と国内価格の動きを毎日チェックした記録。新しい日付を上に追記する。
スプレッドシートは本番サイトに直接反映されるため、ここには「追加・更新すべき行の提案」だけを書く。反映するかどうかはらすくが判断する。

CSVの列は `index.html` の読み込み処理に合わせている:
- CPUシート: `CPU名,PassMarkスコア,コア数,スレッド数,TDP,クロック,キャッシュ,価格(円),コスパ指数`（後半の読み込み処理は `ソケット` 列も参照するので、シートに列があれば埋める）
- GPUシート: `GPU名,3DMark Time Spy,TDP,VRAM,帯域幅,コスパ,価格(円)`
- スコア列が空だとサイトに表示されない（`score > 0` の行だけ読み込むため）。出典のないスコアは書かない

---

## 2026-12-30（水）

**動きなし**（新製品の発売・発売日確定なし、10%以上の値動きなし）。RX 9070 XT の最安は **159,800円（ドスパラ）のまま**（2日続く）。ニュースとしては、GAZLOG が「**RX 9070 XT は1月に中国の希望小売価格が約19%上がる見込み、国内は2月ごろから約19万円に**」と報道（中国の掲示板への投稿が元で、AMD の公式発表ではない）。**シートの価格更新は引き続き保留**。

### 価格（GAZLOG、2026-12-29 集計、在庫ありの最安）
- 前日の記録からの変化（%はこちらで計算）: RTX 5070 Ti 237,800円→244,800円（+2.9%、ツクモ）、RX 9070 GRE 95,800円→99,800円（+4.2%、アーク）。どちらも10%未満
- 横ばい: **RX 9070 XT 159,800円（ドスパラ）**、RTX 5050 74,800円（Joshin）、RTX 5060 79,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RTX 5090 1,298,000円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 96,800円、RX 9070 191,800円（GAZLOG は判定保留のまま）。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6）
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/
- **スプレッドシート**: 提案なし

### メモ（スプレッドシート対象外）
- **RX 9070 XT の1月値上げ観測**（GAZLOG 12/29）: 中国の希望小売価格が 7,999元→9,499元（約+19%）になる見込み、という中国の掲示板「博板堂」への投稿が元。AMD の正式な通知はまだない。記事の推定では、国内は2月ごろから上がり始め、19%分が反映されると約19万円（RTX 5070 と RTX 5070 Ti のほぼ中間）。国内の RX 9070 XT は 2026年8月から約63%上がっている、GeForce も3〜4月ごろに上がる可能性、とも。12/29 に記録した ChannelGate の「1月に大きく値上げ」報道と同じ流れ https://gazlog.jp/entry/radeon-rx9070xt-price-up-19-percent-january-2027/
  - サイト的には「RX 9070 XT を買うなら年末年始のセール中」という記事ネタになりそう（ただし値上げ幅はリーク情報の推定値と明記したほうがいい。こちらの判断）
- **Intel Arc B580 の後継はなし**の見通し（GAZLOG 12/30、リーカー Jaykihn 氏の X 投稿が元。Intel の発表ではない）: Xe3P「Celestial」に続き、Xe4「Druid」でもゲーム向けデスクトップ GPU は出さない見込み。理由は利益率の問題、メモリ価格の高騰、供給制約など。2026年Q3 のデスクトップ GPU 出荷シェアは NVIDIA 約89%・AMD 約9%・Intel 約2%（Jon Peddie Research）。国内の B580 は 10月中旬に約49,800円だったが 12月にはほぼ在庫切れ、とも https://gazlog.jp/entry/intel-arc-b580-successor-not-planned-through-xe4/
  - シートに Arc B580 の行があるなら、在庫がほぼないので「入手困難」扱いを検討してもいいかも（こちらの判断。価格列は出典つきの在庫あり価格がないので触らない）
- RTX 3070 Ti 再販: 中国では GALAX「RTX 3070 Ti FIRE」3,599元（JD、12/27 報道）、Gainward「追风 X3 OC」約3,648元。**日本の発売・取扱店は 12/28 時点で見つからず**（gaming-st.com の記事、12/28 更新） https://gaming-st.com/gpu/rtx-3070-ti-china-return-japan-buy/
- 確認した範囲: GAZLOG（価格・GPU ニュース）、4Gamer（12/28〜30 はパストレーシング解説・PR・プレゼント企画のみ）、ASCII（12/28 は AI プロセッサー記事のみ）、価格.com のグラボ新製品ニュース（取れたのは 12/17 までのキャッシュ）。AKIBA PC Hotline! のビデオカード欄・エルミタージュは 12/26 以降の新しい分を取れず。次回の注目: パソコン工房の RX 9070 XT 特価（134,980円）が 12/31 に終わった後の最安、初売り（1/1〜）、1月の Radeon 値上げ、CES 2027（日本時間 1/6〜）

---

## 2026-12-29（火）

**動きなし**（新製品の発売・発売日確定なし、10%以上の値動きなし）。RX 9070 XT の最安は **159,800円（ドスパラ）のまま**で、12/23 以降はじめて前日と同じ値。ここ数日出たり消えたりしていた 134,979円は、**パソコン工房秋葉原の「1家族1点・12/31まで」の店頭特価**（GIGABYTE GAMING OC 16G、134,980円）の可能性が高い（ゲームPCの秘密基地の記事による。一次告知は未確認）。**シートの価格更新は引き続き保留**。年明けに特価が終わってから決めるのがよさそう（こちらの判断）。

### 価格（GAZLOG、2026-12-28 集計、在庫ありの最安）
- 前日の記録からの変化（%はこちらで計算）: RTX 5070 Ti 240,200円→237,800円（-1.0%、ツクモ）、RTX 5050 72,980円→74,800円（+2.5%、Joshin）。どれも10%未満
- 横ばい: **RX 9070 XT 159,800円（ドスパラ）**、RTX 5060 79,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RTX 5090 1,298,000円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 96,800円（店がツクモ→Joshin）、RX 9070 GRE 95,800円、RX 9070 191,800円（GAZLOG は判定保留のまま）。Arc B580 は在庫ありの価格が未確認のまま
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/
- RX 9070 XT の特価: パソコン工房秋葉原が GIGABYTE「GAMING OC 16G」を 12/31 まで 134,980円（税込、1家族1点、1店舗）で販売と 12/22 に告知、との記述 https://gamepc-zone.jp/bto-market-briefing-2026-12-week4/ 。GAZLOG に 12/23・12/25 に出た「134,979円・パソコン工房・GIGABYTE GAMING OC 16G」と製品・店が一致する（値は1円違い）
- **スプレッドシート**: 提案なし

### メモ（スプレッドシート対象外）
- Radeon の値上げ観測: 中国の業界媒体 ChannelGate（12/18）が「AMD のカードメーカー各社は RX 9000 シリーズの12月の出荷価格の値上げを見送り、1月にもっと大きく上げる可能性」と報道（ゲームPCの秘密基地 12/27 経由。AMD・メーカーの公式発表ではなく、国内店頭への反映時期も不明） https://gamepc-zone.jp/bto-market-briefing-2026-12-week4/ 。参考: ドイツ（Geizhals、3DCenter 集計）では 11月→12月に Radeon 平均 +11.6%、GeForce +4.2% https://en.gamegpu.com/news/zhelezo/videokarty-amd-radeon-podorozhali-na-11-6-za-odin-mesyats-v-dekabre-2026-goda
- CPU リーク: 英小売 LambdaTek に **Core Ultra 9 4970K BFC**（28コア、L3 144MB、PL1 125W、LGA 1954）が £557.99（税抜）／£669.59（税込）、**Core Ultra 7 4870K BFC**（24コア、L3 144MB）が £399.94（税抜）／£479.93（税込）で一時掲載、現在は削除。Intel の発表ではない。発売は 2027年2〜3月の予定とされる https://www.archyde.com/lambdatek-lists-intel-core-ultra-4970k-bfc-144mb-cache/
- CES 2027（1/6〜9）: AMD は Zen 6 のモバイル向け「Medusa」の可能性、デスクトップの Olympic Ridge は COMPUTEX 2027 に延期と報道。Intel は Nova Lake-S などに触れる可能性があり、正式発表は2月下旬のベルリンのイベントという話も（TrendForce 12/28、VideoCardz・TechPowerUp の報道を引用） https://trendforce.com/news/2026/12/28/news-ces-2027-preview-nvidia-may-outline-server-rental-plans-amd-intel-cpu-updates-samsung-humanoid-debut
- RTX 3070 Ti 再販: Gigabyte・MSI・Palit にそれぞれ約4万個の GPU を割り当て、3社で約12万台、うち約6割が中国向けという話（リーカー情報、記事自身が「完全に正確ではない」と注記）。Gigabyte・MSI の出荷は1月上旬。**日本で再販されるかはまだ不明**（ニッチなPCゲーマーの環境構築Z 12/28） https://www.nichepcgamer.com/archives/post-135207.html
- エルミタージュ特価品（12/28 取材、ビックカメラ AKIBA）: MSI GeForce RTX 5060 Ti 8G VENTUS 2X OC PLUS 99,780円、GeForce RTX 5070 12G VENTUS 2X OC 164,280円（どちらも10%ポイント還元、在庫限り）。GAZLOG の最安（89,800円、147,800円）より高いので対象外 https://www.gdm.or.jp/specialprice/
- 確認した範囲: GAZLOG、エルミタージュ（12/28〜29 のアキバ取材班はオーディオ・雑貨・営業時間など）、PC Watch（12/26〜28 に CPU・GPU 単体の記事なし）、4Gamer（12/26〜29 に CPU・GPU の記事なし）、ASCII（12/26〜29 は BTO PC のセール記事のみ）。AKIBA PC Hotline! のビデオカード欄は 12/26 のキャッシュまでしか取れず。次回の注目: パソコン工房の RX 9070 XT 特価が 12/31 に終わった後の最安、1月の Radeon 値上げ、初売り（1/1〜）、CES 2027（日本時間 1/6〜）

---

## 2026-12-28（月）

**動きなし**（新製品の発売・発売日確定なし、10%以上の値動きなし）。RX 9070 XT の最安は 149,980円→**159,800円（+6.5%、ドスパラ）**で、12/23 からの上下がまだ続いている。**シートの価格更新は引き続き保留**。

### 価格（GAZLOG、2026-12-27 集計、在庫ありの最安）
- 前日の記録からの変化（%はこちらで計算）: **RX 9070 XT 149,980円→159,800円（+6.5%、ドスパラ）**、RTX 5070 Ti 247,800円→240,200円（-3.1%、ツクモ）、RTX 5050 74,800円→72,980円（-2.4%、ソフマップ）、RTX 5090 1,299,980円→1,298,000円（-0.2%、ツクモ）。どれも10%未満
- 横ばい: RTX 5060 79,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 96,800円、RX 9070 GRE 95,800円、RX 9070 191,800円（GAZLOG は判定保留のまま）。Arc B580 は在庫ありの価格が未確認のまま
- RX 9070 XT は 12/23〜27 集計で 134,979→159,800→134,979→149,980→159,800円。安い在庫が出たり消えたりしている感じ（こちらの判断）
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/
- **スプレッドシート**: 提案なし

### メモ（スプレッドシート対象外）
- CES 2027: ASUS が 12/14 の ROG 発表告知の「next-generation graphics cards」を「innovative graphics and power solutions」に書き換えた、と報道（ASUS のコメントはなし）。1月に新 GPU が出る可能性が下がった、という見方は記事側の解釈。ROG の配信は 2027/1/5 19:00 PST（日本時間 1/6 12:00）、AMD の基調講演はその約9時間前 https://en.gamegpu.com/news/zhelezo/asus-pomenyala-vsego-dva-slova-v-tekste-ces-2027-i-postavila-pod-somnenie-vykhod-novykh-gpu ／ 元の告知の報道 https://www.techpowerup.com/355806/asus-promises-next-generation-graphics-cards-for-ces-2027
- RTX 3070 Ti 再販: 独代理店の入荷予定日（12/28）だが、国内の発売情報はまだなし https://www.nichepcgamer.com/archives/post-135021.html
- エルミタージュ特価品（最新取材日 12/26、ソフマップAKIBA パソコン・デジタル館）: **Ryzen 7 7700X 37,800円**、Ryzen 7 7700 39,800円（7700X のほうが安い）、Ryzen 7 9800X3D＋ROG STRIX X870-F GAMING WIFI セット 93,000円（数量限定）。GPU は 12/27 の記録と同じ。店頭特価なのでシートには使わない https://gdm.or.jp/specialprice
- 確認した範囲: GAZLOG、AKIBA PC Hotline!（ビデオカード欄は 12/26 の Arc A380 が最新）、エルミタージュ（12/28 のアキバ取材班はオーディオ製品のみ）、PC Watch（12/26〜28 に CPU・GPU の記事なし）、4Gamer（Weekly 4Gamer 12/21〜27 に CPU・GPU の記事なし）。ASCII は未確認。次回の注目: RX 9070 XT の値段、RTX 3070 Ti の国内発売、年末年始セール、CES 2027（AMD 基調講演・ROG 配信は日本時間 1/6）

---

## 2026-12-27（日）

**RX 9070 XT の最安が 149,980円（ツクモ）に戻った（12/25 集計の 134,979円から +11.1%）**（GAZLOG 12/26 集計）。12/23〜26 で 134,979円→159,800円→134,979円→149,980円と4日連続で上下していて、134,979円の在庫は続かないとみる（こちらの判断）。**シートの価格更新は引き続き保留**。CPU・GPU の新製品の発売や発表は、12/26〜27 分では見つからなかった。

### 1. RX 9070 XT が 149,980円に（4日連続で上下）
- **何があったか**: GAZLOG の GPU 価格まとめが **2026-12-26 集計**に更新（在庫ありの最安）。**RX 9070 XT 134,979円→149,980円（+11.1%、ツクモ）**。%は前日の記録との比較でこちらで計算（ページ自体は30日変動 ▲1.34% を表示）
- ほかの変化: **RTX 5070 Ti 234,800円→247,800円（+5.5%、ドスパラ）**。10%未満
- 横ばい: RTX 5050 74,800円（Joshin）、RTX 5060 79,800円（ドスパラ）、RTX 5060 Ti 8GB 89,800円（ツクモ）、RTX 5060 Ti 16GB 143,800円（Joshin）、RTX 5070 147,800円（パソコン工房）、RTX 5080 319,800円（ドスパラ）、RTX 5090 1,299,980円（ツクモ）、RX 9060 XT 8GB 74,800円（ツクモ）、RX 9060 XT 16GB 96,800円（ツクモ）、RX 9070 GRE 95,800円（PCワンズ）、**RX 9070 191,800円（ソフマップ、4日続く。GAZLOG は「判定保留」扱い）**。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6）
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/
- **スプレッドシート（GPUシート）**: **今日も何も変えないのがおすすめ**。ここ4日の最安は 134,979〜159,800円の範囲で、決めきれない。落ち着いたら `価格(円)` 列だけ更新する（シートに該当行がある場合）。今の値で更新するならこれ:
  ```csv
  GPU名,価格(円)
  Radeon RX 9070 XT,149980
  ```
  - RX 9070（191,800円）より RX 9070 XT が安い逆転状態は続いている

### メモ（スプレッドシート対象外）
- GPU 店頭特価（エルミタージュ特価品情報、12/26 掲載、TSUKUMO eX.）: **GAINWARD GeForce RTX 5060 Ghost 76,980円**、PNY GeForce RTX 5060 8GB Overclocked Dual Fan 77,980円、ASUS PRIME-RX9060XT-O16G 99,800円。RTX 5060 は GAZLOG の最安 79,800円より 2,820円安い（-3.5%）。店頭限定・期限の記載なしなので、シートには使わない https://www.gdm.or.jp/specialprice
- エルミタージュの CPU 価格表は 12/25 取材分に更新されているが、ページから個別の価格は取れなかった https://www.gdm.or.jp/price/cpu/
- 確認した範囲: AKIBA PC Hotline!（12/26〜27 分は Arc A380、9700X セット、中古 RTX 4070 SUPER など、すべて記録済みか対象外）、エルミタージュ（12/26 分）。PC Watch・4Gamer・ASCII の 12/26〜27 分は確認できず。次回の注目: RX 9070 XT の価格がどこに落ち着くか、RTX 3070 Ti の国内発売（独代理店の入荷予定は 12/28）、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-26（土）

**RX 9070 XT の最安がまた 134,979円に下がった（12/24 集計の 159,800円から -15.5%、パソコン工房）**（GAZLOG 12/25 集計）。12/23→24→25 で 134,979円→159,800円→134,979円と行ったり来たりしているので、**シートの価格更新はまだ保留**がおすすめ。新製品は **Crowxis のロープロ・1スロット Arc A380 が 12/26 に発売（47,800円）**。古いチップでスコアの出典もないので行の追加はなし。

### 1. RX 9070 XT がまた 134,979円に（3日連続で上下） ★
- **何があったか**: GAZLOG の GPU 価格まとめが **2026-12-25 集計**に更新（在庫ありの最安）。**RX 9070 XT 159,800円→134,979円（-15.5%、パソコン工房）**。トップの価格ティッカーも「RX 9070 XT 前日比 -15.5%（-24,821円）、最安 134,979円（2026-12-25）」
- 同じ 134,979円・同じ店（パソコン工房）の値が 12/23 にも出て、12/24 に消えている。今回 GAZLOG は「在庫あり」扱いだが、在庫が出たり消えたりしている可能性が高い（こちらの判断）
- 12/24 集計からのほかの変化（%はこちらで計算）: RTX 5070 Ti 242,800円→**234,800円（-3.3%、PCワンズ）**、RX 9070 GRE 99,800円→**95,800円（-4.0%、PCワンズ）**。どちらも10%未満
- 横ばい: RTX 5050 74,800円、RTX 5060 79,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 96,800円、**RX 9070 191,800円（ソフマップ、3日続く）**。Arc B580 は在庫ありの価格が未確認のまま
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/ ／ https://gazlog.jp/ （価格ティッカー）。gpuprix での在庫の裏取りは今回できず
- **スプレッドシート（GPUシート）**: **今日は何も変えないのがおすすめ**。134,979円が2〜3日続いたら下の行で更新（シートに該当行がある場合、`価格(円)` 列だけ）
  ```csv
  GPU名,価格(円)
  Radeon RX 9070 XT,134979
  ```
  - 12/25 の提案（159,800円）をすでに反映していても、今日はそのままでよい
  - RX 9070（191,800円）より RX 9070 XT が安い逆転状態は続いている

### 2. 新製品: ロープロ・1スロットの Arc A380（Crowxis）が発売、47,800円
- **何があったか**: Crowxis「CXI-A380-6G/SF/LP/BK」が 12/26 発売（告知どおり）。店頭価格 **47,800円**（AKIBA PC Hotline! の取材協力: ツクモパソコン本店・TSUKUMO eX.・ドスパラ秋葉原本店。エルミタージュはパソコンSHOPアーク・ツクモパソコン本店・TSUKUMO eX. で入荷確認、税込 47,800円）。ブースト 2,000MHz、GDDR6 6GB（96bit、15.5Gbps）、PCIe 4.0、**補助電源不要**、推奨電源 350W、146×69×**18mm の1スロット**、192g、DP×1・HDMI×1、ロープロブラケット付属、保証2年。販売代理店は CFD
- **出典**: AKIBA PC Hotline!「ロープロ/1スロット仕様の「Intel Arc A380」がCrowxisから、価格は47,800円」(2026/12/26) https://akiba-pc.watch.impress.co.jp/docs/news/news/2168322.html ／ エルミタージュ秋葉原（アキバ取材班、2026/12/26） https://www.gdm.or.jp/crew/2026/1226/666823 ／ 告知（12/24） https://www.gdm.or.jp/pressrelease/2026/1224/666443
- **スプレッドシート**: 行の追加はしない（2022年のチップで、出典つきの Time Spy スコアを取れていないため）
  - 12/25 のロープロ RX 9050（47,800円）と同じ値段。サイト的には「1スロットしか空いてない小型PC向け」の紹介ネタ。ただし性能は RX 9050 よりかなり下のはずなので、同じ値段なら RX 9050 を勧める流れになりそう（2スロット・補助電源8ピンが入るなら）

### メモ（スプレッドシート対象外）
- CPU: アスクの「MSI×AMD Special TAG 2026 Ver.4」（**Ryzen 7 9700X ＋ MSI SPATIUM M450 1TB**、税込 **57,800円**、台数限定）がアキバで販売中（パソコンSHOPアーク、ツクモパソコン本店、TSUKUMO eX.）。エルミタージュによると 9700X 単品は 51,800円前後で、約 6,000円で 1TB SSD が付く計算。セット品なので CPU シートの価格には使わない。9700X 単品 51,800円は 12/24 の提案と同じ https://www.gdm.or.jp/crew/2026/1226/666831 ／ https://akiba-pc.watch.impress.co.jp/docs/news/news/2167863.html
- CPU 売れ筋: ITmedia「アキバ速報」（12/26）によると、2026年のアキバの CPU は「おおむね7割が Ryzen、3割が Core」（ショップの話による概算）。パソコンSHOPアーク「ゲーミングマシンのCPUとしてはRyzen X3Dがド定番」 https://www.itmedia.co.jp/pcuser/articles/2612/26/news010.html
- 新製品（店頭展示のみ）: MSI 40周年の **GeForce RTX 5080 16G SUPRIM DRACO EPIC EDITION**、400,000円、数量限定。TSUKUMO eX. で実機展示、店頭販売はなし（AKIBA PC Hotline! 12/25） https://akiba-pc.watch.impress.co.jp/docs/news/news/2167715.html 。限定品なので対象外
- RTX 3070 Ti 再販: 独代理店 ECOM Trading の入荷予定は 12/28、仏 PC21 で GIGABYTE GAMING OC 8G Rev 2.0 が 707ユーロ（在庫なし、仮の価格の可能性）。国内の発売情報はまだなし https://www.thefpsreview.com/2026/12/21/nvidias-rtx-3070-ti-returns-with-a-bigger-older-gpu-inside-and-a-european-price-above-its-2021-launch/
- 確認できなかったもの: エルミタージュの CPU 価格表（12/25 調査に更新されたが、ページを取得できず）、PC Watch・4Gamer・ASCII の 12/25〜26 分。次回の注目: RX 9070 XT の 134,979円が続くか、RTX 3070 Ti の国内発売、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-25（金）

**RX 9070 XT の最安が 159,800円に戻った（12/23 の 134,979円から +18.4%）ので、12/24 の RX 9070 XT 価格更新の提案は取り下げる**（GAZLOG 12/24 集計）。新製品は **Crowxis のロープロ RX 9050 が予定どおり 12/25 に発売（47,800円）**、PowerColor の RX 9070 XT 特別モデルも同日発売（223,800円）。どちらも新チップではなく、出典つきのスコアもないのでシートへの行追加はなし。

### 1. RX 9070 XT が 15万円台に戻る（12/24 の提案は取り下げ） ★
- **何があったか**: GAZLOG の GPU 価格まとめが **2026-12-24 集計**に更新（在庫ありの最安）。**RX 9070 XT 134,979円→159,800円（+18.4%、ドスパラ）**。GAZLOG トップの価格ティッカーも「RX 9070 XT 最安 ¥159,800（前日比 +18.4%）」。別トラッカー（gpuprix、12/24 更新）は「現在の最安」を 134,979円（GIGABYTE GAMING OC 16G、パソコン工房）のまま出しているが、在庫の有無は書かれておらず、表の中で在庫ありの最安は **ASRock Challenger 159,800円**。134,979円は1日だけの値（在庫切れ）だったとみる（こちらの判断）
- 12/23 集計からのほかの変化（%はこちらで計算）: RTX 5060 74,980円→79,800円（+6.4%、ドスパラ）、RX 9060 XT 16GB 89,980円→96,800円（+7.6%、ツクモ）、RTX 5070 Ti 239,800円→242,800円（+1.3%、ドスパラ）、RX 9070 GRE 98,980円→99,800円（+0.8%、アーク）。どれも10%未満
- 横ばい: RTX 5050 74,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、**RX 9070 191,800円（ソフマップ、2日続く）**。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6）
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/ ／ https://gazlog.jp/ （価格ティッカー） ／ gpuprix https://gpuprix.com/japan/gpus/radeon-rx-9070-xt
- **スプレッドシート（GPUシート）**: **12/24 の `Radeon RX 9070 XT,134979` は使わない**。まだ反映していなければ何もしなくてよい。反映済みなら元の値に戻すか、下の値にする（シートに該当行がある場合、`価格(円)` 列だけ）
  ```csv
  GPU名,価格(円)
  Radeon RX 9070 XT,159800
  ```
  - RX 9070 は 191,800円が2日続いたので、12/24 の提案（`Radeon RX 9070,191800`）はそのまま。ただし1店舗の値なのは変わらず
  - RX 9070 XT（159,800円）が RX 9070（191,800円）より安い逆転状態は続いている

### 2. 新製品: ロープロ RX 9050（Crowxis）が発売、47,800円
- **何があったか**: Crowxis「CXA-RX9050-8G/TF/LP/BK」が 12/25 に発売（12/19 に発売予定として記録済み）。店頭価格 **47,800円**（取材協力: ツクモパソコン本店・TSUKUMO eX.）。ブースト 2,600MHz、GDDR6 8GB（128bit、18Gbps）、PCIe 5.0、補助電源 8ピン×1、電源 400W、205×69×40mm の2スロット、3連ファン、ロープロブラケット付属、保証2年。エルミタージュの告知でも発売日 12/25、市場想定売価 税込 47,800円前後
- **出典**: AKIBA PC Hotline!「ロープロ仕様の「Radeon RX 9050」がCrowxisから、3連ファン搭載」(2026/12/25) https://akiba-pc.watch.impress.co.jp/docs/news/news/2167870.html ／ エルミタージュ秋葉原 https://www.gdm.or.jp/pressrelease/2026/1218/665734
- **スプレッドシート**: 行の追加はしない（GPU シートは `3DMark Time Spy` が空だと表示されず、出典つきのスコアを取れていないため）。シートに RX 9050 の行がすでにあるなら、価格の参考値は 47,800円（ただしロープロ版1製品の値。PowerColor「Reaper Radeon RX 9050 8GB GDDR6」は登場時 52,980円 https://akiba-pc.watch.impress.co.jp/docs/news/news/2133926.html ）
  - サイト的には「ロープロで使える一番新しい Radeon」として小型PC向けの紹介ネタ

### 3. 新製品: PowerColor Red Devil RX 9070 XT Relics Edition、223,800円
- **何があったか**: UV ライトで象形文字が浮かぶ RX 9070 XT の特別モデル「RX9070XT 16G-E/OC/UV」が 12/25 発売。税込 **223,800円**、ツクモパソコン本店・パソコンSHOPアークで確認、在庫は僅少。ブースト最大 3,060MHz、16GB GDDR6（256bit、20Gbps）
- **出典**: エルミタージュ秋葉原（アキバ取材班、2026/12/25） https://www.gdm.or.jp/crew/2026/1225/666651 ／ 告知 https://www.gdm.or.jp/pressrelease/2026/1223/666295
- **スプレッドシート**: 対象外（既存チップの特別デザイン版で、RX 9070 XT の最安 159,800円より 6万円以上高い。価格列には使わない）

### メモ（スプレッドシート対象外）
- ベンチ（リーク）: **Core Ultra 9 4950K（Nova Lake-S）の Geekbench 6** が 12/23 付で登録。シングル **3,695**、マルチ **23,804**。比較の Core Ultra 9 285K（Notebookcheck の計測値）はシングル 3,230、マルチ 23,079 で、シングル約 +14%、マルチ約 +3%。仕様は 28コア（P8＋E16＋LP-E4）、L3 36MB、ベース 3.4GHz、最大 5.4GHz（285K の 5.7GHz より 0.3GHz 低い）。発売時期の記載なし（GAZLOG 12/24）。PassMark ではないので CPU シートには使えない https://gazlog.jp/entry/core-ultra-9-4950k-geekbench6-single-core-14-percent/
- CPU 価格: AKIBA PC Hotline! の「12月後半のCPU価格」（12/24、記録済み）以降、新しい相場記事は見つからず。12/24 の CPU 価格更新提案（9800X3D 74,800円など）は有効なまま
- 価格.com のグラボ新製品ニュース、AKIBA PC Hotline! のビデオカードカテゴリ（取れたのは 12/19 までのキャッシュ）に、上の2つ以外の CPU・グラボ新製品は見つからず https://akiba-pc.watch.impress.co.jp/category/pcparts/vga/
- 確認できなかったもの: 4Gamer・ASCII・PC Watch の 12/24〜25 分（PC Watch の GPU カテゴリは 12/23 のキャッシュで新製品記事なし）、価格.com の 9800X3D の最新価格。次回の注目: RX 9070 XT が 15万円台で落ち着くか、RX 9070 の 19万円台が続くか、RTX 3070 Ti の国内発売（独代理店の入荷予定 12/28）、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-24（木）

**Ryzen の大幅特売がほぼ終わり、Ryzen 7 9800X3D は 74,800円（12/10 の 57,800円から +29.4%）に戻った**（AKIBA PC Hotline!「12月後半のCPU価格」）。**12/10 の CPU 価格更新の提案は取り下げ**て、下の値に置き換える。GPU は **RX 9070 XT が 134,979円（-9.9%）に下がり**、RX 9070 は 191,800円（+25.5%）にさらに上がった。新製品の国内発売・発売日確定はなし。

### 1. 12月後半のCPU価格：Ryzen 特売終了、9800X3D・9700X が3割高 ★
- **何があったか**: AKIBA PC Hotline! の相場調査（12/24 公開、**12/12〜12/19 調査**、アキバ店頭の最安値）。記事の要点は「Ryzen の大幅特売はほぼ終了、9950X3D2 と 9950X3D がわずかに安い以外は値上がり」「Core Ultra 200S Plus は特価販売が続くが上昇傾向」
- 10%前後以上動いたモデル（前回比は記事の値、前回は 12/10 記録の値、%はこちらで計算）:

  | モデル | 今回最安 | 前回比 | 前回（12/10） | 変化率 |
  |---|---|---|---|---|
  | Ryzen 7 9800X3D | **74,800円** | +17,000 | 57,800円 | **+29.4%**（特売前の 11/26 の 71,800円比では +4.2%） |
  | Ryzen 7 9700X | **51,800円** | +12,000 | 39,800円 | **+30.2%**（11/26 の 44,800円比でも +15.6%） |
  | Ryzen 5 5700X（AM4） | 37,800円 | +9,000 | 28,800円 | +31.2% |
  | Ryzen 5 5600（AM4） | 25,800円 | +7,000 | 18,800円 | +37.2% |
  | Core i5-14400 | 32,780円 | +2,980 | 29,800円 | +10.0% |
  | Ryzen 5 8500G | 25,980円 | -2,720 | 28,700円 | -9.5%（特売） |

  - 10%未満: Ryzen 9 9950X 103,482円（+5.8%）、Ryzen 5 7500F 29,280円（+8.5%）、Core Ultra 7 270K Plus 53,780円（+3,980）、Core Ultra 5 250KF Plus 33,780円（+1,980）、Core Ultra 5 250K Plus 35,624円（+824）、Core Ultra 9 285K 115,800円（-1.8%）、Ryzen 9 9950X3D 131,580円（-1,220）、Ryzen 9 9950X3D2 173,800円（-2,500）
  - 据え置き: Ryzen 9 9900X 71,000円、Ryzen 7 5800X3D 56,500円（記事の前回比は -7,180 と書かれているが、値は 12/10 と同じ）、Core Ultra 7 265K 44,780円、Core i5-14400F 26,480円、Ryzen 7 9850X3D 76,870円、Ryzen 5 9600X 41,280円
  - 第13世代 Core i5-13500 が 39,980円で一部ショップに入荷
- **出典**: AKIBA PC Hotline!「Ryzenの大幅特売はほぼ終了、Core Ultra 200S Plusも値上がり [12月後半のCPU価格]」(2026/12/24) https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2167055.html （前回 12/10: https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2163411.html ）
- **スプレッドシート（CPUシート）の価格更新提案（12/10 の提案と置き換え）**: シートに該当行がある場合、**`価格(円)` 列だけ**を下の値にする（スコアなど他の列は既存のまま。`コスパ指数` は既存の式で再計算）。行がない場合は追加しない（出典つきのスコアを今回取っていないため）
  ```csv
  CPU名,価格(円)
  Ryzen 7 9800X3D,74800
  Ryzen 9 9950X,103482
  Ryzen 9 9900X,71000
  Ryzen 7 9700X,51800
  Ryzen 7 5800X3D,56500
  Ryzen 5 5700X,37800
  ```
  - 12/10 の提案（9800X3D 57,800円など）を**まだ反映していなければ、そちらは使わない**。反映済みなら上の値に戻すのがおすすめ（いまのままだと 9800X3D が実勢より 17,000円安く表示される）
  - シートの現在値はこちらから読めないので、すでに同じ値なら更新不要
- **サイト的な価値**: 「9800X3D の特売終わった？」は年末に検索されやすい。コスパ順位でも 9800X3D・9700X が12月前半より下がる

### 2. RX 9070 XT が約1割安、RX 9070 はさらに値上がり
- **何があったか**: GAZLOG の GPU 価格まとめが **2026-12-23 集計**に更新（在庫ありの最安）。12/21 集計からの主な変化（%はこちらで計算）:
  - **RX 9070 XT 149,800円→134,979円（-9.9%、パソコン工房）**。別の価格トラッカー（**12/24 更新**）でも在庫あり最安は 134,979円（GIGABYTE Radeon RX 9070 XT GAMING OC 16G、パソコン工房）で一致。同ページの直近3か月の中央値は 142,800円
  - **RX 9070 152,799円→191,800円（+25.5%、ソフマップ）**。別トラッカーの最新は 12/22 更新の 143,280円（ASUS Prime RX 9070 16GB OC、Amazon.co.jp）のまま。12/1〜12/20 は 125,800円で横ばいだった
  - そのほか: RX 9070 GRE 94,800円→98,980円（+4.4%、ツクモ）、RTX 5070 Ti 234,800円→239,800円（+2.1%、ドスパラ）、RTX 5050 72,800円→74,800円（+2.7%、Joshin）
  - 横ばい: RTX 5060 74,980円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6）
- **出典**: GAZLOG https://gazlog.jp/entry/gpu-daily-charts/ ／ gpuprix https://gpuprix.com/japan/gpus/radeon-rx-9070-xt ／ https://gpuprix.com/japan/gpus/radeon-rx-9070
- **スプレッドシート（GPUシート）の価格更新提案**: シートに該当行がある場合、`価格(円)` 列だけを直す（他の列は既存のまま。`コスパ` は既存の式で再計算）
  ```csv
  GPU名,価格(円)
  Radeon RX 9070 XT,134979
  Radeon RX 9070,191800
  ```
  - RX 9070 XT は2つの出典・2日分で同じ値なので、反映しやすい
  - RX 9070 は 12/23 に決めた「14万円台以上が続いたら GAZLOG の最安で提案」に当たるので入れたが、**191,800円は1店舗だけの値で、別トラッカーの 143,280円（12/22）と5万円近く離れている**。迷うなら 143,280 にするか、もう1日待つのもあり。どちらにしても RX 9070 XT より高い逆転状態は続いている
  - 1月の Radeon 値上げ（12/22 記録）の前なので、XT の値下がりは在庫を売り切る動きとも読める（こちらの推測。記事にそう書いてあるわけではない）

### メモ（スプレッドシート対象外）
- ベンチ: Intel Arc B580 がドライバー更新（2025年1月の 6257 → 2026年11月の 9175）で、1080p・19タイトル平均でレイトレ +29%、ラスタライズ +16%。Control Resonant のレイトレは 34.3→81.1fps。初期ドライバーで落ちていた5本も動くようになった。テストは独 ComputerBase、GAZLOG 12/23 が紹介。3DMark Time Spy の数値はないので GPU シートには使えない https://gazlog.jp/entry/intel-arc-b580-driver-ray-tracing-29-percent-faster/
  - サイト的には Arc B580 の紹介文に「ドライバーで伸びた」と一言足せるネタ
- 価格.com のグラボ新製品ニュースは 12/17（ASUS ROG RTX 5070 Ti、記録済み）が最新のまま https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- AKIBA PC Hotline! は 12/24 に HDD・SSD の12月後半価格も出したが、CPU・グラボ単体の新製品記事はなし https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2167022.html ／ https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2167053.html
- 確認できなかったもの: エルミタージュ・4Gamer・ASCII の 12/23〜24 分（今回は一覧を取得できず）、PC Watch の GPU カテゴリ（取れたのは 12/23 朝のキャッシュで、CPU・グラボの新製品記事なし）。次回の注目: RX 9070 の値段が落ち着くか、RX 9070 XT の 13万円台が続くか、RX 9050 ロープロカードの 12/25 発売（12/19 記録）、RTX 3070 Ti の国内発売（独代理店の入荷予定 12/28）、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-23（水）

**動きなし**（12/22〜12/23 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売・発売日確定、人気モデルの相場の10%以上の値下がりは見つからず。Ryzen 9 9950X の Amazon タイムセールはあるが期間限定の1店舗特価）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案は有効なまま。RX 9070 の値上がりは下のとおり様子見を続ける）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめは **2026-12-21 集計のまま**（12/23 朝の時点で更新なし）。値は 12/22 記録と同じ（RX 9070 152,799円、RX 9070 XT 149,800円 など） https://gazlog.jp/entry/gpu-daily-charts/
  - RX 9070: 別の価格トラッカーの **12/22 更新**でも在庫あり最安は **143,280円**（ASUS Prime RX 9070 16GB OC、Amazon.co.jp）で、12/21 と同じ。14万円台が2日続いた。直近3か月の中央値は 128,081円（同ページ） https://gpuprix.com/japan/gpus/radeon-rx-9070
  - GAZLOG の新しい集計が出て14万円台以上が続いていたら、GPU シートの `価格(円)` 更新を提案する（値はその日の GAZLOG の在庫あり最安）。RX 9070 XT より高い逆転状態も続いている
- CPU 特価: **Ryzen 9 9950X が Amazon タイムセールで 87,983円**（税込、記事の通常価格 114,950円から23%オフ。12/21 配信、セール期間の記載なし）。12/10 の提案値 97,800円（アキバ店頭最安）より **-10.0%**（%はこちらで計算）。期間限定の1店舗特価なので提案値は変えない https://www.gdm.or.jp/pressrelease/2026/1221/666114
- うわさ（報道ベース）: Nova Lake-S は Intel 18A の生産能力が足りず、デスクトップ向けのリーク済み7モデルと 4+8 構成の Compute Tile が TSMC N2P 製になり、18A-P はエントリーの 4+0 構成だけという報道（台湾・経済日報、リーカー Jaykihn 氏の一覧）。上位〜中位は品薄になりにくい一方、TSMC の値上げで安くはなりにくいと記事は見ている。発売日の記載なし（GAZLOG 12/22） https://gazlog.jp/entry/intel-nova-lake-tsmc-due-to-tight-fab-capacity/
- エルミタージュ: 12/23 分は Jetson 用キャリアボード、ASUS ROG の 26.5型 OLED モニター、アイオーデータの HDD・NAS 値上げ（来月から）、MSI 年末年始感謝祭、BIWIN の CES 2027 向け SSD で、CPU・グラボ単体の新製品なし。特価情報は 12/19 取材が最新のまま https://www.gdm.or.jp/pressrelease_tag/ces2027 ／ https://www.gdm.or.jp/specialprice
- AKIBA PC Hotline!: 12/22 分は福袋、ケース、ゲームパッド、中古品などで CPU・グラボの新製品なし。相場調査の最新は「12月前半のCPU価格」（12/10）のまま https://akiba-pc.watch.impress.co.jp/ ／ https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2163411.html
- 4Gamer: 12/22 分は FFXIV 推奨PC（LEVEL∞、G-Master）など完成品PCだけ https://www.4gamer.net/hardware/
- 価格.com のグラボ新製品ニュースは 12/17（ASUS ROG RTX 5070 Ti、記録済み）が最新のまま https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- 確認できなかったもの: PC Watch・ASCII の 12/22〜23 分（取れたのは古いキャッシュのみ）、価格.com の 9800X3D・9950X の最新価格。次回の注目: GAZLOG の新しい集計（RX 9070 の値段）、12月後半のCPU価格（AKIBA PC Hotline!）、RX 9050 ロープロカードの 12/25 発売、RTX 3070 Ti の国内発売（独代理店の入荷予定 12/28）、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-22（火）

**動きなし**（12/21〜12/22 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売・発売日確定、人気モデルの10%以上の値下がりは見つからず。RX 9070 の最安が1日で2割上がったが、安い在庫が切れただけの可能性が高いので様子見）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案は有効なまま）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-21 集計**に更新（在庫ありの最安）。12/20 集計からの変化は **RX 9070 125,800円→152,799円（+21.5%、%はこちらで計算、ソフマップ）**だけ。ほかは横ばい: RTX 5050 72,800円、RTX 5060 74,980円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円、RTX 5070 147,800円、RTX 5070 Ti 234,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円、RX 9070 GRE 94,800円、RX 9070 XT 149,800円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6） https://gazlog.jp/entry/gpu-daily-charts/
  - RX 9070 は 12/1 から 125,800円（Joshin の ASRock Challenger、12/15 財経新聞の記録）でずっと横ばいだった。その在庫が切れたとみられる。別の価格トラッカーでは 12/21 更新の在庫あり最安が **143,280円**（ASUS Prime RX 9070 16GB OC、125,800円比 +13.9%、こちらで計算）で、GAZLOG より安い。どちらでも10%以上の値上がり https://gpuprix.com/ja/japan/gpus/radeon-rx-9070
  - いまは RX 9070（152,799円）の方が上位の RX 9070 XT（149,800円）より高い逆転状態。サイトのコスパ順位が実勢とずれる可能性がある
  - 1日だけの値なので今回は提案しない。明日以降も14万円台以上が続いたら GPU シートの `価格(円)` 更新候補（シートに行がある場合、価格列だけ。値はその日の GAZLOG の在庫あり最安に合わせる想定）:
    ```csv
    GPU名,価格(円)
    Radeon RX 9070,（続いたらその日の最安を入れる）
    ```
- Radeon 値上げ続報: AIB 各社は12月の卸価格を上げず在庫販売を優先、値上げは中止ではなく1月に先送りで、上げ幅は大きくなる見込み（中国・博板堂の報道）。対象は RX 9070 XT／9070／9070 GRE／9060 XT など GDDR6 の主要モデル全体で、メモリ容量が大きいほど上げ幅も大きい。店頭価格に出るのは2月ごろの見込みで、記事は「買うなら年末年始のセール」としている（GAZLOG 12/21）。12/15 記録の「12/20 ごろまで値上げしない」は、そのまま1月まで据え置きに延びた形 https://gazlog.jp/entry/radeon-rx9000-december-price-up-skipped/
  - 上の RX 9070 の値上がりはこの値上げとは別（卸価格は据え置きなので、在庫切れの影響とみる）
- GeForce 卸価格（中国）: 12/21 と 12/14 の代理店→小売店の卸価格を比べると、RTX 5070 が約100元（約2,400円）、RTX 5060 Ti 16GB・8GB が約50元（約1,200円）、RTX 5060 が約20元（約480円）下がった。理由は需要の低迷。さらに下がるとしても小幅、と記事は予想。日本の店頭価格には触れていない（ニッチなPCゲーマー 12/22） https://www.nichepcgamer.com/archives/post-135057.html
- 新製品（記録済みの続報）: Crowxis のロープロ RX 9050「CXA-RX9050-8G/TF/LP/BK」12/25 発売を ASCII も 12/21 に記事化（12/19 記録済み、価格の新情報なし） https://ascii.jp/elem/000/004/462/4462619/
- うわさ（海外）: Nova Lake-S の BCLK OC はコンピュートタイルだけで、倍率 OC は従来どおり（GAZLOG 12/21。12/21 に TweakTown の見出しで記録した話の国内記事） https://gazlog.jp/entry/intel-nova-lake-s-bclk-overclock-compute-tile-only/
- エルミタージュ: 12/22 分は MINIX の小型 AI ワークステーション（Core Ultra X7 358H）と MSI Z990 マザーの予告で、CPU・グラボ単体の新製品なし。特価情報は 12/19 取材が最新のまま（ツクモeX. の Radeon AI PRO R9700 AI TOP 32G 369,800円、記録済み）。12/22 のサイコムの RTX 5060 Ti 搭載 FFXIV 推奨PC はパーツ単体ではない https://www.gdm.or.jp/roadmap/ ／ https://www.gdm.or.jp/specialprice ／ https://www.gdm.or.jp/pressrelease/2026/1222/666091
- 価格.com のグラボ新製品ニュースは 12/17（ASUS ROG RTX 5070 Ti、記録済み）が最新のまま https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- AKIBA PC Hotline!: 相場調査の最新は「12月前半のCPU価格」（12/10）のままで、12月後半はまだ出ていない。12/20〜21 分は中古PCと Arc G3 搭載の携帯ゲーミングPC「Predator Atlas 8」だけ https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/index.html ／ https://akiba-pc.watch.impress.co.jp/docs/news/news/2166308.html
- PC Watch（12/21 分まで）・4Gamer（12/18 分まで）にデスクトップ向け CPU・GPU の新製品・価格記事なし https://pc.watch.impress.co.jp/backno/top/index.html ／ https://www.4gamer.net/hardware/
- 確認できなかったもの: 価格.com の 9800X3D の最新価格・CPU 売れ筋ランキング（今回は見ていない）、AKIBA PC Hotline!・PC Watch・4Gamer の 12/22 分（取れたのは前日までのキャッシュ）。次回の注目: RX 9070 の最安が戻るか、12月後半のCPU価格（AKIBA PC Hotline!）、9800X3D の値戻り、RX 9050 ロープロカードの 12/25 発売、RTX 3070 Ti の国内発売、年末年始セール、CES 2027（日本時間 1/6〜）

---

## 2026-12-21（月）

**動きなし**（12/20〜12/21 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売・発売日確定、人気モデルの相場の10%以上の値下がりは見つからず。1店舗だけの数量限定特価はあったが、すぐ売り切れて相場は動いていない）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案は有効なまま。9800X3D の通販最安は提案値より少し上のまま）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-20 集計**に更新（在庫ありの最安）。12/19 集計からの変化は **RTX 5060 78,800円→74,980円（-4.8%、%はこちらで計算、パソコン工房）**だけ。横ばい: RTX 5050 72,800円、RTX 5060 Ti 8GB 89,800円、RTX 5060 Ti 16GB 143,800円（3日続く）、RTX 5070 147,800円、RTX 5070 Ti 234,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円、RX 9070 GRE 94,800円、RX 9070 125,800円、RX 9070 XT 149,800円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6） https://gazlog.jp/entry/gpu-daily-charts/
- 1店舗の限定特価: アプライド西福岡店が 12/20 に X で **ASUS PRIME Radeon RX 9060 XT 16GB を 39,800円**で告知、数時間で売り切れ（同時に出した ASRock RX 9070 XT の開封品も売り切れ、価格は記事に記載なし）。台湾 KOCPC（12/21）が店舗の X 投稿を引用。RX 9060 XT 16GB の通販最安 89,980円の半額以下（-55.8%、こちらで計算）だが、数量非公開の店頭限定で終了済み。シートの価格にはしない https://en.kocpc.com.tw/archives/29587 ／ 店舗の投稿 https://x.com/ap_nishifukuoka/status/2134453740006785109
  - 海外でも話題（TweakTown・Digital Citizen 12/20）。Digital Citizen は店名を書いていない https://www.digitalcitizen.life/radeon-rx-9060-xt-16gb-drops-to-246-at-japanese-retailer-before-selling-out/
- RTX 3070 Ti（再生産、国内未定）続報: GIGABYTE「RTX 3070 Ti GAMING OC 8G Rev. 2.0」がフランスの販売店に 12/17 から **707ユーロ（税込、記事換算で約12.3万円）**で掲載（在庫はまだなし）。ドイツの代理店の入荷予定は 12/28。GIGABYTE が米国・欧州のサイトにも載せたので日本発売の可能性は上がった、国内価格は 11〜12万円前後の見込み（RTX 5060 Ti 8GB の 12/20 最安 89,800円の約3割高）と記事は予想。フレーム生成非対応で 5060 Ti 8GB より選ぶ理由は薄いとも（GAZLOG 12/20） https://gazlog.jp/entry/rtx3070ti-comeback-listed-in-europe-at-707-euro/
  - 国内で発売・価格・出典つきのスコアがそろったら GPU シートの追加候補（変わらず）
- Radeon 値上げ: 「AIB は 12/20 ごろまで値上げしない」（12/15 記録）の期限が過ぎたが、12/21 時点で国内の値上げ実施の報道は見つからず。GAZLOG 12/20 集計でも RX 9000 は全モデル横ばい。1月の供給価格の再値上げ→国内は2月ごろ、という見方（12/17 記録）のまま https://www.nichepcgamer.com/archives/post-134904.html ／ https://gazlog.jp/entry/radeon-rx9000-price-up-again-from-january-2027/
- うわさ（海外）: Nova Lake-S は eCLK のOCがコンピュートタイルに限られ、SoC のベースクロックはロックされるとの報道（TweakTown 12/20、本文未確認） https://www.tweaktown.com/news/archive/2026/12/index.html
- ベンチ（海外）: Hardware Unboxed が RX 9070 XT で DLSS Ray Reconstruction（MOD 経由）を試し、FSR 4.1 の方が7割近く速いという結果（TweakTown 12/19 の見出し、本文未確認）。シートのスコア（Time Spy）とは別の話 https://www.tweaktown.com/news/archive/2026/12/index.html
- エルミタージュ: 12/20 に Ryzen 5 5500F のレビュー（11/27 発売の既存品、記録済み）。12/19 に CPU 価格表を更新（12/18 調査、個別価格は取得できず）、AMD CPU＋対象マザーの同時購入特価。12/21 分は CPU・グラボの新製品なし（モニター、AM5 空冷クーラー、Z990 マザーの予告） https://hermitadm.gdm.or.jp/whats_new/ ／ https://www.gdm.or.jp/review/2026/1220/663684
- 価格.com のグラボ新製品ニュースは 12/17（ASUS ROG RTX 5070 Ti、記録済み）が最新 https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- PC Watch は 12/19 分が最新（CPU・グラボの新製品記事なし）。12/21 20時から年末座談会の配信あり https://pc.watch.impress.co.jp/backno/top/index.html ／ https://pc.watch.impress.co.jp/docs/news/2165310.html
- 確認できなかったもの: 価格.com の 9800X3D の最新価格・CPU 売れ筋ランキング（取得の許可が出ず）、AKIBA PC Hotline! の 12/19〜21 分（取得できたのは 12/15 時点の古い一覧のみ）、エルミタージュの CPU 価格表の中身、4Gamer の 12/19〜21 分、TweakTown の記事本文。次回の注目: 12月後半のCPU価格（AKIBA PC Hotline!）、9800X3D の値戻り、RX 9050 ロープロカードの 12/25 発売、RTX 3070 Ti の国内発売、Radeon の店頭価格、CES 2027（日本時間 1/6〜）

---

## 2026-12-20（日）

**動きなし**（12/19〜12/20 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売・発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案は有効。ただし下のとおり 9800X3D の通販最安は提案値より少し上に戻っている）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-19 集計**に更新（在庫ありの最安）。12/18 集計からの変化（%はこちらで計算）: **RTX 5050 68,800円→72,800円（+5.8%）**、RTX 5060 Ti 8GB 93,800円→89,800円（-4.3%）、RTX 5070 Ti 239,800円→234,800円（-2.1%）、RTX 5070 149,800円→147,800円（-1.3%）、RX 9070 GRE 93,800円→94,800円（+1.1%）。どれも10%未満。横ばい: RTX 5060 78,800円、RTX 5060 Ti 16GB 143,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円、RX 9070 125,800円、RX 9070 XT 149,800円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6） https://gazlog.jp/entry/gpu-daily-charts/
  - RTX 5060 Ti 16GB は 143,800円で2日続いた（12/17 の 131,980円から +9.0%）。10%は超えていないので提案はまだしない
- CPU 価格（参考）: 価格.com の Ryzen 7 9800X3D の最安が **12/20 時点 59,919円**、7日前（54,592円）から **+5,327円（+9.8%、%はこちらで計算）**。12/10 の提案値 57,800円（アキバ店頭）より約3.7%高いが、11月後半の 71,800円よりはまだ約17%安い https://bbs.kakaku.com/bbs/K0001661801/SortID=26457303/
  - シートに反映するなら、57,800（12/10 の店頭最安）か今の通販最安かはシートの価格の取り方に合わせて、らすく判断。値戻りが続くなら提案値を見直す
  - 価格.com の CPU 売れ筋ランキング（**12/18 更新**、集計 12/11〜12/17）の最安値: 9800X3D 59,919円、Ryzen 7 5800X3D 10th Anniversary Edition 49,396円、Core Ultra 7 270K Plus 49,980円、Ryzen 7 9700X 40,000円、Ryzen 7 5700X 31,800円、Ryzen 9 9950X3D 109,500円、Ryzen 9 5900XT 52,980円、Ryzen 5 5500GT 20,980円、Core Ultra 5 250K Plus 34,125円、Core i5-14400F 24,980円 https://kakaku.com/pc/cpu/ranking_0510/
- 海外（国内未定）: 再生産の **GeForce RTX 3070 Ti** が中国で販売開始。Gainward「RTX 3070 Ti 追风X3 OC」が JD.com などで 3,649元（記事の換算で約87,576円）、GPU は RTX 3080 Ti 用の GA102 の転用、8GB GDDR6X、TGP 320W。日本での販売は未確認（ニッチなPCゲーマー 12/19） https://www.nichepcgamer.com/archives/post-134996.html
  - 続報: GIGABYTE「RTX 3070 Ti GAMING OC 8G（Rev. 2.0）」がドイツの代理店サイトで **12/28 入荷**予定。中国以外でも出る可能性。価格は記載なし、日本は不明（ニッチなPCゲーマー 12/20） https://www.nichepcgamer.com/archives/post-135021.html
  - 国内で出たら RTX 5060（78,800円）との比較で話題になりそう。発売・価格・出典つきのスコアがそろったら GPU シートの追加候補
- アキバ特価（エルミタージュ特価情報、最新取材日 12/19）: 新しい個別価格は ツクモeX. の GIGABYTE Radeon AI PRO R9700 AI TOP 32G 369,800円（12/18 取材、記録済み）だけ。ほかは価格の記載なし https://www.gdm.or.jp/specialprice
- AKIBA PC Hotline! の 12/19 分は ASUS ROG RTX 5070 Ti（ドスパラ専売、記録済み）、RTX Spark 搭載ミニPC、ゲーミングPCのレビュー、中古品のみ。12/20 分はまだなし https://akiba-pc.watch.impress.co.jp/
- PC Watch の 12/19 分にデスクトップ向けCPU・GPUの新製品・価格記事はなし。4Gamer は 12/18 の GIGABYTE 完成品PC（AORUS PRIME 5、RTX 5080＋Ryzen 7 9700X、63万円前後）だけでパーツ単体の話ではない https://pc.watch.impress.co.jp/backno/top/index.html ／ https://www.4gamer.net/games/259/G025981/20261218008/
- Ryzen 8000 新モデル（8695G など）の国内発売日・価格はまだ出ていない（見つかるのは 12/2 前後の記事のみ） https://gaming-st.com/cpu/ryzen-7-8695g-specs-japan-release/
- 確認できなかったもの: エルミタージュのプレスリリース一覧（取得失敗）、Tom's Hardware の RTX 3070 Ti 記事本文、4Gamer・PC Watch の 12/20 分。次回の注目: 9800X3D の値戻りが続くか、RTX 5060 Ti 16GB の値上がり、12月後半のCPU価格（AKIBA PC Hotline!）、RX 9050 ロープロカードの 12/25 発売、Radeon の店頭価格（1月の値上げうわさ）、CES 2027（日本時間 1/6〜）

---

## 2026-12-19（土）

**動きなし**（12/18〜12/19 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売、人気モデルの10%以上の値下がりは見つからず。既存GPUの新しいカードの発売確定は1枚あるが、価格はチップの最安と同じでシートの行は変わらない）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-18 集計**に更新（在庫ありの最安）。12/17 集計からの変化（%はこちらで計算）: **RTX 5060 Ti 16GB 131,980円→143,800円（+9.0%、値上がり）**、RTX 5050 67,970円→68,800円（+1.2%）、RX 9070 GRE 94,800円→93,800円（-1.1%）。どれも10%未満。横ばい: RTX 5060 78,800円、RTX 5060 Ti 8GB 93,800円、RTX 5070 149,800円、RTX 5070 Ti 239,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円、RX 9070 125,800円、RX 9070 XT 149,800円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6） https://gazlog.jp/entry/gpu-daily-charts/
  - RTX 5060 Ti 16GB は 12/1〜12/6 の 143,980円〜139,980円の水準に戻った形。最安は PNY 製（TSUKUMO）143,800円で、別の価格トラッカーでも同じ値（12/18 18:05 集計） https://kaidoki.madosyo.com/m/s/gpu-geforce-rtx-5060-ti-16gb
  - もう少し上がって10%を超える、または数日続くなら GPU シートの `価格(円)` 更新候補（そのときに改めて提案する）
- 新製品（12/25 発売確定）: Crowxis（CFD販売）「CXA-RX9050-8G/TF/LP/BK」。Radeon RX 9050（7月に国内発売済みの既存チップ）のロープロファイル対応カード。ブースト 2,600MHz、GDDR6 8GB（18Gbps／128bit）、8ピン×1、推奨電源 400W、長さ 203mm・2スロット。**12/25（金）発売**、想定売価 **47,800円前後**（エルミタージュ 12/18） https://www.gdm.or.jp/pressrelease/2026/1218/665734
  - RX 9050 8GB の国内最安は今も 47,800円（GIGABYTE GV-R9050GAMING OC-8GD、ドスパラ、12/19 更新の価格トラッカー）なので同額。シートの価格は変わらない https://gpuprix.com/ja/japan/gpus/radeon-rx-9050-8gb
- 新製品（国内未定）: PowerColor「Red Devil Radeon RX 9070 XT 16GB GDDR6 Relics Edition」（RX9070XT 16G-E/OC/UV）を 12/18 に発表。紫外線で象形文字が浮かぶバックプレートの特別モデル。ブースト最大 3,060MHz（OC）、8ピン×3、推奨電源 900W、340mm。国内発売は未発表（エルミタージュ 12/18） https://www.gdm.or.jp/pressrelease/2026/1218/665821
  - 欧州ではオランダの Alternate で 1,399ユーロ（税込）で販売開始との報道（Aroged 12/18） https://www.aroged.com/a-video-card-with-a-uv-pattern-and-a-mystery-powercolor-has-released-the-radeon-rx-9070-xt-red-devil-relics-edition-for-e1400/
- RTX 5090: 北米の大手量販店で 12月から週あたりの入荷が1〜2枚→数十枚（約10倍）に増えたといううわさ（Moore's Law Is Dead 発、未確認）。国内最安は 1,299,980円で、在庫は10枚（11月中旬は3枚）。記事は国内価格が下がるとしても2027年初め以降と見ている（GAZLOG 12/18） https://gazlog.jp/entry/geforce-rtx-5090-supply-up-10x-in-north-america/
- うわさ・ベンチ: Zen 6 のノート向け「Medusa Point」の試作品（22コア44スレッド、最大 3,954MHz、45W 想定）が Geekbench 6 でシングル 3,105／マルチ 21,277。記事の表では Ryzen AI Max+ 395（2,932／20,968）並み（GAZLOG 12/18）。ノート向けの試作品なのでシート対象外 https://gazlog.jp/entry/zen6-22core-medusa-point-geekbench-leak/
- CPU のセット特価: Ryzen 7 9800X3D＋ASUS X870-F マザーのセットが 93,000円、数量限定（週刊アスキー 12/18 の見出し）。CPU 単体の相場の動きではない https://weekly.ascii.jp/archive/top/202612/
- アキバ特価（エルミタージュ特価情報、12/18 取材）: ツクモeX. で GIGABYTE Radeon AI PRO R9700 AI TOP 32G が 369,800円（期間限定）。ほかはパソコン工房 秋葉原パーツ館の RTX 5060〜5080 搭載カードの数量限定特価、ツクモeX. の GeForce・Radeon 特価（12/20 まで）だが、個別の価格は書かれていない https://www.gdm.or.jp/specialprice
- セール: パソコン工房「超 歳末大売り出し」が店舗 12/19〜12/31、通販 12/18 16:00〜12/31 11:59。CPU・グラボの個別価格は記事になし（AKIBA PC Hotline! 12/19） https://akiba-pc.watch.impress.co.jp/docs/news/news/2166156.html
- PC Watch の GPU カテゴリは 12/14 の記事が最新のまま（12/19 時点） https://pc.watch.impress.co.jp/category/semicon_peripheral/gpu/
- 確認できなかったもの: 価格.com のグラボ新着（12/10 時点のキャッシュしか取れず）、4Gamer の 12/18〜19 分、AKIBA PC Hotline! の「12月後半のCPU価格」（まだ出ていない）。次回の注目: RTX 5060 Ti 16GB の値上がりが続くか、12月後半のCPU価格、Radeon の店頭価格（1月の値上げうわさ）、CES 2027（日本時間 1/6〜）

---

## 2026-12-18（金）

**動きなし**（12/17〜12/18 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売・発売日確定、人気モデルの10%以上の値下がりは見つからず。12/18 発売の2枚は前回記録済み）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-17 集計**に更新（在庫ありの最安）。12/15 集計からの変化は **RTX 5070 149,980円→149,800円**（-180円）だけで、ほかは横ばい: RTX 5050 67,970円、RTX 5060 78,800円、RTX 5060 Ti 8GB 93,800円、RTX 5060 Ti 16GB 131,980円、RTX 5070 Ti 239,800円、RTX 5080 319,800円、RTX 5090 1,299,980円、RX 9060 XT 8GB 74,800円、RX 9060 XT 16GB 89,980円、RX 9070 GRE 94,800円、RX 9070 125,800円、RX 9070 XT 149,800円。Arc B580 は在庫ありの価格が未確認のまま（直近記録 66,480円、12/6） https://gazlog.jp/entry/gpu-daily-charts/
- CPU 価格（参考）: 価格.com の CPU 売れ筋ランキング（**12/17 更新**、集計 12/10〜12/16）の最安値は Ryzen 7 9800X3D 57,181円、Core Ultra 7 270K Plus 49,980円、Ryzen 7 9700X 40,000円、Ryzen 7 5800X3D 10th Anniversary Edition 50,076円、Ryzen 7 5700X 29,800円、Ryzen 9 9950X3D 109,500円、Ryzen 9 5900XT 53,429円、Ryzen 5 5500GT 20,980円、Core Ultra 5 250K Plus 34,536円、Core i5-14400F 24,980円。9800X3D は 12/13 の日別最安 54,592円から約 +4.7%（%はこちらで計算）で少し戻したが、12/10 の提案値 57,800円（店頭）とほぼ同じなので提案はそのまま https://kakaku.com/pc/cpu/ranking_0510/
  - 5800X3D 10th Anniversary Edition は 7月発売の既存品（新製品ではない）
- 12/18 発売の2枚（前回記録済み）: ASUS「ROG Strix GeForce RTX 5070 Ti 16GB GDDR7」が 12/18 ドスパラ専売で発売、301,800円（財経新聞 12/18）。RTX 5070 Ti 最安 239,800円より上の高級モデルなのでシートは変わらない https://www.zaikei.co.jp/article/20261218/883136.html
- うわさ・ベンチ: Nova Lake-S 最上位「Core Ultra 9 4970K BFC」の内蔵GPU（16 CU、最大 3,100MHz）が Geekbench 6 OpenCL で 13,845。記事の比較では Core Ultra 9 285K（約20,000）より 30〜32% 低く、UHD Graphics 770（約8,000）の約1.7倍。発売前サンプルのリーク（GAZLOG 12/17） https://gazlog.jp/entry/core-ultra-9-4970k-bfc-igpu-geekbench-leak/
- うわさ: Zen 6 世代のノート向け Ryzen（Medusa Point）は電力効率が現行より最大50%向上か（GAZLOG 12/17）。ノート向けなのでシート対象外 https://gazlog.jp/entry/zen6-medusa-point-power-efficiency-50-percent/
- うわさ（海外、本文未確認）: Tom's Hardware の 12/16〜17 の見出しに Nova Lake のダイショット（L3 144MB）と「Core Ultra 7 4850K がリークのマルチコアで 270K Plus を上回る」記事。本文が取得できず数値は未確認 https://www.tomshardware.com/news/archive/2026/12
- ドライバ: AMD Software 26.12.1（12/17、ゲーム対応版）。性能・価格の話ではない https://www.4gamer.net/games/022/G002212/20261217012/
- アキバ特価: AKIBA PC Hotline!「アキバお買い得価格情報（速報版）」（12/18、調査 12/17）で CPU・グラボの目立つ特価は Palit RTX 4060 8GB の開封済みバルク品 45,980円（パソコン工房 秋葉原パーツ館）くらい。ツクモで MSI Z890 マザー＋対象CPU同時購入で最大15,000円引き（2027/1/14まで） https://akiba-pc.watch.impress.co.jp/docs/sale/2165840.html
- PC Watch の 12/16〜18 分にデスクトップ向けCPU・グラボの新製品・価格記事はなし（RTX Spark ミニPC のみ）。エルミタージュの 12/18 分もCPU・グラボの発売なし（水冷・メモリ・ファンなど） https://pc.watch.impress.co.jp/backno/top/index.html ／ https://www.gdm.or.jp/pressrelease_tag/ces2027
- 確認できなかったもの: AKIBA PC Hotline!「"長いトンネル"から抜け出しつつあるIntel、来年には新製品を複数投入」（12/17）の本文（取得の許可が出ず。製品名・時期は未確認） https://akiba-pc.watch.impress.co.jp/docs/news/news/2165472.html 、Tom's Hardware の記事本文。次回の注目: 12月後半のCPU価格（AKIBA PC Hotline!）、Radeon の店頭価格（1月の値上げうわさ）、CES 2027（日本時間 1/6〜）

---

## 2026-12-17（木）

**動きなし**（12/16〜12/17 にゲーム向けデスクトップCPU・GPUの新チップの発表・国内発売、人気モデルの10%以上の値下がりは見つからず。既存GPUの新しいカードが2枚 12/18 発売で確定したが、どちらもチップ単位の最安より高く、シートの行は変わらない）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- 新製品（12/18 発売確定）: GIGABYTE「GV-N506TWF2MAX-8GD」（RTX 5060 Ti 8GB、GDDR7 28Gbps／128bit、コアクロック 2,572MHz）。**12/18 発売予定**、Amazon で先行取り扱い後に他店へ。想定売価 **104,300円前後**（12/16 プレスリリース）。RTX 5060 Ti 8GB の最安 93,800円（GAZLOG 12/15 集計）より約11%高い（%はこちらで計算）ので、GPU シートの `価格(円)` は変わらない https://prtimes.jp/main/html/rd/p/000001199.000032645.html
- 新製品（12/18 発売確定）: ASUS「ROG Strix GeForce RTX 5070 Ti 16GB GDDR7」（ROG-STRIX-RTX5070TI-16G-GAMING）。**12/18（金）発売、ドスパラ専売**、想定売価 **301,800円前後**。ブースト 2,482MHz（OC モード）、全長 332mm・3.2スロット（エルミタージュ 12/17）。RTX 5070 Ti の最安 239,800円よりかなり上の高級モデルなのでシートは変わらない https://www.gdm.or.jp/pressrelease/2026/1217/665421
- うわさ: AMD が **2027年1月**から RX 9000 シリーズ（GPU＋GDDR6 のセット）の供給価格を再び上げる見通し、国内店頭は **2月ごろ**から上がるとの見方。上げ幅は不明、VRAM が多いモデルほど上がる（RX 9060 XT は 16GB の方が 8GB より上がる）。GDDR6 の見積もりが 10〜12月期に 50ドル→60ドル前後（約20%）になったという数字のみ。博板堂のリーカー発で公式発表ではない（GAZLOG 12/16）。12/15 に記録した「12/20 ごろまで値上げしない」うわさの続報 https://gazlog.jp/entry/radeon-rx9000-price-up-again-from-january-2027/
  - サイト的には、2月ごろ RX 9070 XT（今 149,800円）・RX 9060 XT の価格が上がったら GPU シートの `価格(円)` 更新候補
- うわさ: 再生産される RTX 3070 Ti は RTX 3080 Ti 用の GA102 チップの在庫転用で、数は限られる。GIGABYTE・MSI は12月下旬、Palit は2027年1月に出荷見込み、中国本土向けで日本の販売は未発表（GAZLOG 12/16） https://gazlog.jp/entry/rtx3070ti-comeback-uses-ga102-stock/
- GPU 価格: GAZLOG の GPU 価格まとめは **2026-12-15 集計**のまま更新なし（値は前回記録と同じ。RTX 5060 Ti 8GB 93,800円、RTX 5070 149,980円、RX 9070 XT 149,800円 など）。今回のキャッシュも全モデル「在庫あり価格は未確認」表示 https://gazlog.jp/entry/gpu-daily-charts/
- CPU 価格（参考・12/10 時点の通販最安）: ゲーミングスタイルのまとめで Ryzen 7 9800X3D 53,900円、9700X 39,209円、9600X 34,879円、9950X3D 109,065円、Core Ultra 7 270K Plus 49,979円、Core Ultra 5 250K Plus 35,051円。12/14 に記録した価格.com の日別最安（9800X3D 5万3〜5千円台）と同じ水準で、新しい動きではない https://gaming-st.com/cpu/cpu-price-ryzen-9000-core-ultra-200s-plus-buy-2026-12/
- 価格.com のグラボ新着（発売日順）は 12/4 発売の ASUS「UGEN-ARC-PRO-B70-32G」が最新のまま（12/15 時点のキャッシュ。上の2枚は 12/18 発売なのでまだ載っていない） https://kakaku.com/pc/videocard/itemlist.aspx?pdf_so=d2
- 確認できなかったもの: AKIBA PC Hotline! トップ（今回は取得の許可が出ず）、PC Watch・4Gamer の 12/16〜17 分、RTX 50 SUPER・Nova Lake・Zen 6 の新しいリーク（検索で出るのは古い記事のみ）。次回の注目: 12/18 発売の2枚の店頭価格、12月後半のCPU価格（AKIBA PC Hotline!）、Radeon の店頭価格、CES 2027（日本時間 1/6〜）

---

## 2026-12-16（水）

**動きなし**（12/15〜12/16 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめが **2026-12-15 集計**に更新（在庫ありの最安）。12/12 集計からの変化（%はこちらで計算）: **RTX 5060 Ti 8GB 84,753円→93,800円（+10.7%）**、RTX 5050 64,045円→67,970円（+6.1%）、RTX 5070 Ti 235,800円→239,800円（+1.7%）、RTX 5080 309,800円→319,800円（+3.2%）、RTX 5060 79,800円→78,800円（-1.3%）、RX 9070 GRE 93,800円→94,800円（+1.1%）、RTX 5090 1,298,000円→1,299,980円。横ばい: RTX 5070 149,980円、RTX 5060 Ti 16GB 131,980円、RX 9070 XT 149,800円、RX 9070 125,800円、RX 9060 XT 16GB 89,980円、RX 9060 XT 8GB 74,800円。Arc B580 は在庫ありの価格が引き続き未確認（直近の記録は 66,480円） https://gazlog.jp/entry/gpu-daily-charts/
  - RTX 5060 Ti 8GB は 12/11 集計と同じ 93,800円に戻った。12/12 の 8万円台は一時的だったので、GPU シートの価格更新候補からは外す
  - 全体的に小幅な値上がり。値下がりは RTX 5060 の 1,000円だけ
- Radeon の価格（財経新聞 12/15）: Sapphire 日本公式の「Radeon、欲しい時が買い時です」投稿（12/14、前回記録済み）を受けて RX 9070 XT の国内価格を整理した記事。12/15 の在庫あり最安は 149,800円（Joshin、ASRock Steel Legend、GAZLOG 調べ）、RX 9070 は 125,800円（ASRock Challenger、Joshin）。発売時の希望小売価格 112,980円、5/24 の特価 87,800円との比較あり（型番・店が違う例同士の比較と記事が注記）。新しい値上げの事実はなし https://www.zaikei.co.jp/article/20261215/882408.html
- AKIBA PC Hotline! 12/16: 12/12 の「AMD FAN FES 2026 in UENO」レポート。日本AMDが2026年を振り返った内容で、新製品・価格・発売日の発表はなし。Radeon AI PRO R9700（32GB）はローカルAI需要で販売が伸び、35〜40万円の価格帯で買えるとの話 https://akiba-pc.watch.impress.co.jp/docs/news/news/2165119.html
- エルミタージュ 12/15〜16 の見出しに CPU・グラボの新製品発売・価格はなし（ケース、ファン、RTX Spark 搭載ノート・ミニPCなど） https://www.gdm.or.jp/
- AKIBA PC Hotline! の 12/15 分にも CPU・グラボの入荷・価格記事はなし（取れたのは 12/15 19:05 更新分まで） https://akiba-pc.watch.impress.co.jp/
- 価格.com のグラボ新着（発売日順）は 12/4 発売の ASUS「UGEN-ARC-PRO-B70-32G」（最安 354,800円）が最新のまま（12/15 時点のキャッシュ） https://kakaku.com/pc/videocard/itemlist.aspx?pdf_so=d2
- GAZLOG の GPU ニュース一覧は 12/11 の記事（RDNA 5 の Infinity Cache 廃止、RTX 3070 Ti 再生産）が最新のまま（12/15 時点のキャッシュ） https://gazlog.jp/archive/category/gpu-news/
- 確認できなかったもの: PC Watch・ニッチなPCゲーマーのトップページ（今回は取得の許可が出ず）、4Gamer の 12/15〜16 分、RTX 50 SUPER の新しいリーク記事（OC3D は取得失敗）。次回の注目: 12/20 以降の Radeon の店頭価格、12月後半のCPU価格（AKIBA PC Hotline!）、CES 2027（日本時間 1/6〜）

---

## 2026-12-15（火）

**動きなし**（12/14〜12/15 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめは **2026-12-12 集計**のまま更新なし（取れたのは 12/14 時点のキャッシュ）。値は前回記録と同じ（RTX 5060 Ti 8GB 84,753円、RTX 5060 79,800円、RTX 5080 309,800円、RX 9070 XT 149,800円 など）。今回のキャッシュでは全モデル「対象店の在庫あり価格は未確認」表示に変わっていて、30日変動の列もなくなっている（ページの表示形式が変わった可能性）。Arc B580 の直近価格は 66,480円の表示のまま https://gazlog.jp/entry/gpu-daily-charts/
- 中国の卸価格（うわさ・情報筋ベース）: RTX 5000 シリーズの卸価格が再び下落。12/14 時点で 12/7 比、RTX 5070 約250元安（約6,500〜6,700元）、RTX 5060 Ti 16GB 約50元安（約5,450〜5,700元）、RTX 5060 Ti 8GB 約100元安（約3,650〜3,850元）、RTX 5060 約30元安（約3,230〜3,350元）。理由は需要の弱さで、記事は「底は近いか」としている（ニッチなPCゲーマー 12/15）。12/9 に記録した「下げ止まり」からまた下がった形。RTX 5070 でも約4%（%はこちらで計算）なので国内店頭にすぐ大きく効くほどではない https://www.nichepcgamer.com/archives/post-134901.html
- うわさ: Radeon RX 9000 シリーズの値上げが少し延期、AIB は **12/20 ごろまで**値上げしない方針とのこと（RTX 5000 の価格下落・需要・在庫が理由）。安い在庫がなくなれば値上げは避けられない、という見方。値上げ幅・対象モデルの数字はなし、情報源は中国サプライチェーンの匿名筋で AMD の公式発表ではない。追記で Sapphire Technology Japan が X に「Radeon、欲しい時が買い時です」と投稿したことも紹介（ニッチなPCゲーマー 12/14）。12/11 の「12月から値上げ」うわさの続報 https://www.nichepcgamer.com/archives/post-134904.html
  - サイト的には、12/20 以降に RX 9070 XT・RX 9060 XT などの店頭価格が上がるかが次の注目。上がったら GPU シートの `価格(円)` の更新候補
- 新製品予告: ASUS が CES 2027 にあわせた ROG のオンライン発表会「Explore the ROG Lab」を日本時間 **2027/1/6（水）12:00** から YouTube で配信。「次世代グラフィックスカード」を披露予定と明記されているが、採用GPU・製品名・価格・発売日は未発表（エルミタージュ 12/15） https://www.gdm.or.jp/pressrelease/2026/1215/664912
  - RTX 50 SUPER が CES 2027 で出るといううわさは前から海外で報道されている（公式発表ではない） https://overclock3d.net/news/gpu-displays/nvidia-rtx-50-super-series-targets-ces-2027-launch-report-claims/
- 携帯型ゲームPC: Acer「Predator Atlas 8」（Intel Arc G3 シリーズ搭載、8型）が **12/21 に国内発売**（4Gamer 12/14 の見出し、エルミタージュ 12/14）。本文は取得できず価格・スペックは未確認。デスクトップ向けパーツではないのでシート対象外 https://www.4gamer.net/games/127/G012747/20261214022/ ／ https://www.gdm.or.jp/pressrelease/2026/1214/664787
- PC Watch 12/14: パソコン工房 LEVEL∞ の BTO 2機種で「RTX 5060 Ti と RTX 5070 Ti の価格差は18万5千円」という比較特集。BTO の話でパーツ単体の価格ではない https://pc.watch.impress.co.jp/docs/topic/special/2163897.html
- 価格.com のグラボ新着（発売日順）は 12/4 発売の ASUS「UGEN-ARC-PRO-B70-32G」（最安 354,800円、記録済み）が最新のままで、12/5 以降の新製品なし https://kakaku.com/pc/videocard/itemlist.aspx?pdf_so=d2
- AKIBA PC Hotline! のビデオカードカテゴリも 12/4 の ASUS Arc Pro B70 が最新（12/14 時点のキャッシュ） https://akiba-pc.watch.impress.co.jp/category/pcparts/vga/
- アキバ特価（エルミタージュ特価情報）は 12/12 取材分が最新のまま（12/13 の回で記録済み） https://www.gdm.or.jp/specialprice/
- Ryzen 8000 新モデル（8695G など）の国内発売日・価格はまだ出ていない（検索で見つかるのは 12/2 前後の記事のみ）
- 確認できなかったもの: 価格.com の 9800X3D 価格推移（今回は取得の許可が出ず）、4Gamer・PC Watch の 12/15 分（12/14 時点のキャッシュしか取れず）、Predator Atlas 8 の記事本文。次回の注目: 12/20 以降の Radeon の店頭価格、12月後半のCPU価格（AKIBA PC Hotline!）、RTX 5060 Ti 8GB の 8万円台が続くか、CES 2027（日本時間 1/6〜）

---

## 2026-12-14（月）

**動きなし**（12/13〜12/14 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効。下の 9800X3D のメモのとおり、むしろ反映してよさそう）。

### メモ（スプレッドシート対象外）
- Ryzen 7 9800X3D の 5万円台は一時的な特売ではなさそう: 価格.com の価格推移グラフで、12月の日別最安は 12/1 55,540円 → 12/9 53,777円（月内最安）→ 12/13 **54,592円**。12月に入ってからずっと 5万3〜5千円台で推移している（12/10 の提案値 57,800円＝アキバ店頭最安より 5.5% 安い。%はこちらで計算）。ページ上の「現在の最安」は 56,280円（ディーライズ）と表示されていて日別表と一致しないので、数字は日別表の方を記録 https://kakaku.com/item/K0001661801/pricehistory/
  - 12/10 に「特売なのですぐ戻るかも」と書いた点は、少なくとも通販最安では2週間続いているので心配は小さい。`価格(円)` を 57,800（店頭）にするか 5万4千円台（通販）にするかはシートの既存の価格の取り方に合わせて、らすく判断
- GPU 価格: GAZLOG の GPU 価格まとめは **2026-12-12 集計**のまま更新なし（取れたのは 12/13 時点のキャッシュ）。値は前回記録と同じ（RTX 5060 Ti 8GB 84,753円、RTX 5060 79,800円、RTX 5080 309,800円、RX 9070 XT 149,800円 など）。Arc B580 は直近の最安 66,480円の表示はあるが、在庫ありの価格は引き続き「未確認」 https://gazlog.jp/entry/gpu-daily-charts/
  - RTX 5060 Ti 8GB の 8万円台が続くかは、新しい集計が出ていないのでまだ判断できず（価格更新の提案は保留のまま）
- 新製品（国内未定）: MSI「GeForce RTX 5070 12G DOCTOR DOOM EDITION OC」（マーベルのドクター・ドゥーム コラボ、全高12cmの可動フィギュア付属）。台湾で 12/16 発売、日本は未定、価格・クロックの記載なし（エルミタージュ 12/14 更新） https://www.gdm.or.jp/pressrelease/2026/1214/664740
- うわさ・ベンチ: Nova Lake の通常版最上位「Core Ultra 9 4950K」（28コア、L3 36MB、ベース 3.4GHz、P コア最大 5.4GHz）の ES 品が Geekbench 5 に掲載。シングル 2,643／マルチ 28,588 で、記事の比較では Ryzen 9 9950X よりシングル +3%・マルチ +19%、Core Ultra 9 285K よりシングル約 +10%・マルチ約 +9%。Intel リファレンスマザーでのリーク、クロック・電力設定は不明（GAZLOG 12/11）。12/12 に記録した bLLC 版 4970K BFC とは別モデル。CES 2027 待ちなのでシート対象外 https://gazlog.jp/entry/core-ultra-9-4950k-geekbench-leak/
- 確認できなかったもの: AKIBA PC Hotline!・PC Watch・4Gamer・GAZLOG カテゴリ一覧の 12/13〜14 分（12/12 以前のキャッシュしか取れず）、エルミタージュのアキバ価格表（12/14 更新だが価格が画像のみ）、特価情報は 12/12 取材分が最新（12/13 の記録済み）。次回の注目: 年末の「12月後半のCPU価格」（AKIBA PC Hotline!）、RTX 5060 Ti 8GB の価格、CES 2027（日本時間 1/6〜）に向けた Nova Lake・RTX 50 SUPER まわりの発表

---

## 2026-12-13（日）

**動きなし**（12/12〜12/13 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめ（**2026-12-12 集計**、在庫ありの最安）。12/11 集計からの変化（%はこちらで計算）: **RTX 5060 Ti 8GB 93,800円→84,753円（-9.6%）**、RTX 5060 74,980円→79,800円（+6.4%）、RTX 5080 319,800円→309,800円（-3.1%）。どれも10%未満。ほかは RTX 5090 1,298,000円、RTX 5070 Ti 235,800円、RTX 5070 149,980円、RTX 5060 Ti 16GB 131,980円、RTX 5050 64,045円、RX 9070 XT 149,800円、RX 9070 125,800円、RX 9070 GRE 93,800円、RX 9060 XT 16GB 89,980円、RX 9060 XT 8GB 74,800円 で横ばい。Arc B580 は在庫ありの価格が引き続き未確認 https://gazlog.jp/entry/gpu-daily-charts/
  - RTX 5060 Ti 8GB は10%ラインぎりぎり。明日以降も 8万円台が続くなら GPU シートの `価格(円)` 更新候補（そのときに改めて提案する）
  - 同まとめの30日変動は RTX 5060 Ti 8GB -22.98%、RTX 5070 +13.64% と大きく出ているが、価格は 12/10〜11 と同じか上の通りなので、30日前の基準価格の入れ替わりによるもの
- 新製品（国内未定）: ASUS「UGen Intel Arc Pro B65 Super 32GB」がドイツ・オーストリア・スイスで発売（12/11 現地発表）。希望小売価格 1,799ユーロで上位の Arc Pro B70 32GB と同額。Xe² コア20基、最大2.75GHz、GDDR6 32GB（256bit、608GB/s）、TBP 280W、ブロワー2スロット。AI処理向けのワークステーションカードで、日本の発売時期・価格は未発表（エルミタージュ 12/13） https://www.gdm.or.jp/pressrelease/2026/1213/664647
- うわさ: RTX 3070 Ti の再販は MSI・GIGABYTE・Palit の3社のみ、中国市場のみ、12月末〜1月上旬の出荷見込み。価格の話なし。博板堂のリーカー発で NVIDIA の公式発表ではない（ニッチなPCゲーマー 12/12）。日本で出る可能性は低そう https://www.nichepcgamer.com/archives/post-134824.html
- Nova Lake 向けの Intel Z990 マザー: GIGABYTE が Mini-ITX のティザー動画を公開、ASRock は Z990 ATX 全モデルに 8ピンCPU補助電源3基を採用へ（エルミタージュ 12/12）。CPU 本体はまだ CES 2027 待ち https://www.gdm.or.jp/pressrelease/2026/1212/664532 ／ https://www.gdm.or.jp/pressrelease/2026/1212/664528
- アキバ特価（エルミタージュ特価情報 12/11〜12 取材）: TSUKUMO eX. で Radeon・GeForce 搭載グラボが 12/18（金）までお買い得（具体的な価格の記載なし）。ツクモパソコン本店で Core Ultra 5 250K Plus＋ASUS TUF GAMING B860-PLUS WIFI のセットが 49,980円（数量限定）。パソコン工房 秋葉原パーツ館で GIGABYTE RTX 3050 6GB（GV-N3050WF2OCV2-6GD）34,980円。どれもCPU・グラボ単体の相場の動きではない https://www.gdm.or.jp/specialprice/
- ゲーム推奨スペック: PC版「ファイナルファンタジーVII リベレーション」（2027/4/8 発売）の動作スペック公開。推奨（1080p/60fps・中）は RX 7600 XT／RTX 3060、Ryzen 7 5700X／Core i7-10700。4K/60fps・高は RX 7900 XTX／RTX 5070 Ti（ニッチなPCゲーマー 12/12）。「このゲームに必要なグラボ」系のページを作るならネタになる https://www.nichepcgamer.com/archives/post-134831.html
- 不具合情報: Windows 11 のタスクマネージャーで CPU クロックがベースクロックのまま表示される不具合。表示だけで実際のクロックは変動している、KB5143899 では未修正（ニッチなPCゲーマー 12/12）。ベンチ記事を書くときの注意点 https://www.nichepcgamer.com/archives/post-134843.html
- 確認できなかったもの: エルミタージュの CPU 価格表（12/11 取材分が更新されたことは確認したが、個別価格のページは取得できず）、AKIBA PC Hotline!・PC Watch・4Gamer・価格.com の 12/12〜13 分（古いキャッシュしか取れず）、ITmedia の古田雄介さんの週末アキバ記事（12/7 分までしか取れず）。次回の注目: RTX 5060 Ti 8GB の 8万円台が続くか、9800X3D の 5万円台が続くか、12月後半のCPU価格

---

## 2026-12-12（土）

**動きなし**（12/11〜12/12 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（12/10 の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめ（**2026-12-11 集計**、在庫ありの最安）。前回記録から変わったのは RX 9070 XT 145,800円→**149,800円**（+2.7%、Joshin）だけで、10%未満。ほかは RTX 5090 1,298,000円、RTX 5070 149,980円、RTX 5060 Ti 16GB 131,980円、RTX 5060 74,980円、RX 9070 125,800円、RX 9060 XT 16GB 89,980円 で横ばい。今回はじめて記録した分: RTX 5080 319,800円、RTX 5070 Ti 235,800円、RTX 5060 Ti 8GB 93,800円、RTX 5050 64,045円、RX 9060 XT 8GB 74,800円、RX 9070 GRE 93,800円。Arc B580 は在庫ありの価格が引き続き未確認 https://gazlog.jp/entry/gpu-daily-charts/
  - 12/11 に書いた「AMD が12月から RX 9000 の価格に GDDR6 値上がりを反映」のうわさは、今のところ RX 9070 XT の小幅な値上がりだけで、はっきりした動きにはなっていない
- うわさ・ベンチ: Nova Lake の bLLC 搭載モデル「Core Ultra 9 4970K BFC」（8P+16E+4LP の28コア、3.3〜5.5GHz、L3 144MB）が Geekbench に掲載。記事の数値でシングル 3366／マルチ 27419、Core Ultra 9 285K（2806／25631）よりシングル約20%・マルチ約7%高い。製品版の最終結果かは不明、Intel の公式発表ではない。CES 2027 で発表予定の世代なので、まだシート対象外（ニッチなPCゲーマー 12/12） https://www.nichepcgamer.com/archives/post-134835.html
- UL が 3DMark の新世代ベンチマークの情報を公開（パストレーシングを多用した最も負荷の高いテスト）。名称とリリース時期は未発表。出たらGPUシートのスコア列の候補になるかも（4Gamer 12/11） https://www.4gamer.net/games/143/G014363/20261211040/
- アキバ特価（AKIBA PC Hotline! 12/10〜11調査）: ツクモで MSI の X870E/X870 マザーと Ryzen 9000/8000/7000 の同時購入で 12,000円引き（2027/1/7まで）。CPU単体の値下げではない。グラボの特価記載はなし https://akiba-pc.watch.impress.co.jp/docs/sale/2163823.html
- 価格.com のグラボ新製品ニュースは 12/4 の ASUS「UGen Intel Arc Pro B70 32GB」が最新のまま（記録済み） https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- PC Watch 12/11 分: CPU・グラボの新製品・価格記事はなし（RTX Spark ノートの検証、Radeon で AI を試す記事、ゲーミングノートのセールなど） https://pc.watch.impress.co.jp/backno/top/index.html
- 確認できなかったもの: PC Watch・4Gamer の 12/12 分（まだ記事なし／取得できず）、AKIBA PC Hotline! のトップとビデオカードカテゴリ（古いキャッシュのみ）、エルミタージュの 12/10 以降のプレスリリース一覧。次回の注目: RX 9000 の店頭価格がさらに上がるか、9800X3D の 5万円台が続くか、12月後半のCPU価格

---

## 2026-12-11（金）

**動きなし**（12/10〜12/11 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし（昨日の Ryzen 9000 価格更新の提案はそのまま有効）。

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめ（**2026-12-10 集計**）は 12/9 集計から最安価格が全モデル同じ（RTX 5090 1,298,000円、RTX 5070 149,980円、RTX 5060 Ti 16GB 131,980円、RTX 5060 74,980円、RX 9070 XT 145,800円、RX 9070 125,800円、RX 9060 XT 16GB 89,980円 など）。Arc B580 は在庫ありの価格が引き続き未確認 https://gazlog.jp/entry/gpu-daily-charts/
- うわさ: AMD が AIB に GDDR6 の値上がり（約50ドル→約60ドル、約20%）を通知し、12月から Radeon RX 9000 シリーズのグラボ価格に反映するよう勧めたとの報道。値上げ幅・対象モデルの具体的な数字はなし、情報源は中国サプライチェーンの匿名筋で AMD の公式発表ではない（ニッチなPCゲーマー 12/9）。国内店頭への反映はまだ見えていない（上の GAZLOG では RX 9000 は横ばい） https://www.nichepcgamer.com/archives/post-134669.html
- うわさ: GeForce RTX 3070 Ti が再生産・再販され、12月下旬〜1月上旬に出荷との情報。主に中国向けで、日本で出るかは不明、価格の話なし。博板堂のリーカー発で NVIDIA の公式発表ではない（ニッチなPCゲーマー 12/10） https://www.nichepcgamer.com/archives/post-134754.html
- NVIDIA が「Reflex 2」（Frame Warp）を発表、PC版「THE FINALS」が最初の対応タイトル。NVIDIA の数値で RTX 5070・4K最高設定のとき遅延 50ms→13ms（-74%）。GeForce RTX シリーズ対応。製品ではないのでシート対象外（4Gamer 12/10） https://www.4gamer.net/games/869/G086964/20261210017/
- BTO 週報（ゲームPCの秘密基地 12/11）: BTO 本体の30日変化率は RTX 5080 搭載機 +6.41%、RTX 5070 Ti 搭載機 +5.53%、RX 9070 XT 搭載機 +3.75%、RTX 5060 搭載機 -1.63%。パーツ単体ではないので参考 https://gamepc-zone.jp/bto-market-briefing-2026-12-week2/
- 価格.com のグラボ新製品ニュースは 12/4 の ASUS「UGen Intel Arc Pro B70 32GB」（記録済み）が最新のまま https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- エルミタージュ 12/10〜11 の見出しに CPU・グラボの新製品発売はなし（クーラー・ケースなど） https://www.gdm.or.jp/
- 確認できなかったもの: PC Watch の 12/11 分（取得できたのは 12/10 までで、CPU・グラボの新製品・価格記事なし）、AKIBA PC Hotline! のビデオカードカテゴリ（古いキャッシュのみ）。次回の注目: RX 9000 の店頭価格が上がり始めるか、9800X3D の 5万円台が続くか、12月後半のCPU価格

---

## 2026-12-10（木）

**Ryzen 7 9800X3D が約2割値下がりして 57,800円に**（AKIBA PC Hotline!「12月前半のCPU価格」）。Ryzen 9000 を中心に10%以上の値下がりが多い。新製品の国内発売・発売日確定はなし。

### 1. 12月前半のCPU価格：Ryzen 9000 が大幅特売 ★
- **何があったか**: AKIBA PC Hotline! の相場調査（12/10 公開、**11/28〜12/5 調査**、アキバ店頭の最安値）で、Ryzen 9000 シリーズを中心に大きく値下がり。記事は「大幅特売」と書いているが、期間限定かどうか・どのショップかは書かれていない。Core Ultra 200S Plus も複数ショップで特売
- 10%以上動いたモデル（前回比は記事の値、前回価格と%はこちらで計算。前回価格は 11/26 の「11月後半」の記録と一致）:

  | モデル | 今回最安 | 前回比 | 前回 | 変化率 |
  |---|---|---|---|---|
  | Ryzen 7 9800X3D | **57,800円** | -14,000 | 71,800円 | **-19.5%** |
  | Ryzen 5 5700X（AM4） | 28,800円 | -6,000 | 34,800円 | -17.2% |
  | Ryzen 9 9950X | 97,800円 | -13,780 | 111,580円 | -12.3% |
  | Ryzen 7 5800X3D（AM4） | 56,500円 | -7,180 | 63,680円 | -11.3% |
  | Ryzen 7 9700X | 39,800円 | -5,000 | 44,800円 | -11.2% |
  | Ryzen 9 9900X | 71,000円 | -7,970 | 78,970円 | -10.1% |
  | Core Ultra 9 285K | 117,980円 | +28,000 | 89,980円 | **+31.1%**（9万円切りの店の在庫がなくなったため） |

  - 10%未満の値下がり: Core i5-14400 29,800円（-9.1%）、Ryzen 7 8700G 48,909円（-9.1%）、Ryzen 5 9600 39,000円（-8.4%）、Ryzen 5 8600G 33,800円（-8.2%）、Core Ultra 7 270K Plus 49,800円（-7.4%）、Core Ultra 9 285 99,980円（-7.3%）、Ryzen 5 7600 34,180円（-6.3%）、Core Ultra 5 250KF Plus 31,800円（-6.4%）、Ryzen 7 9850X3D 76,878円（-6.0%）、Core Ultra 5 250K Plus 34,800円（-5.9%）、Core i7-14700 59,800円（-5.0%）など
  - 小幅: Ryzen 5 9600X 41,300円、Core Ultra 7 265K 44,780円、Core Ultra 7 265KF 40,980円、Ryzen 9 9900X3D 102,480円
  - Core i5-14500 は再入荷して 47,980円。Ryzen 5 5500F（16,980円）は 11/27 発売で記録済み
- **出典**: AKIBA PC Hotline!「Ryzen 9000シリーズなど最大20％近い大幅特価、Core Ultra 200S Plusも特売 [12月前半のCPU価格]」(2026/12/10) https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2163411.html
- **スプレッドシート（CPUシート）の価格更新提案**: シートに該当行がある場合、**`価格(円)` 列だけ**を下の値に直す（スコアなど他の列は既存のまま。`コスパ指数` は既存の式で再計算）。行がない場合は追加しない（出典つきのスコアを今回取っていないため）
  ```csv
  CPU名,価格(円)
  Ryzen 7 9800X3D,57800
  Ryzen 9 9950X,97800
  Ryzen 9 9900X,71000
  Ryzen 7 9700X,39800
  Ryzen 7 5800X3D,56500
  Ryzen 5 5700X,28800
  ```
  - 注意: 記事が「特売」と書いているので、一時的な値段の可能性あり（調査は 12/5 時点で、Amazon ブラックフライデー本セール期間中）。すぐ戻ると「サイトの値段が安すぎる」になるので、反映するかはらすく判断。迷うなら 9800X3D だけ先に直す手もある
  - Core Ultra 9 285K の値上がり（+31.1%）は在庫切れによるものなので価格列は据え置きがおすすめ
  - シートの現在値はこちらから読めなかった（シートのCSVにアクセスできない環境）ので、すでに同じ値なら更新不要
- **サイト的な注意**: `index.html` のフォールバック内蔵データは Ryzen 7 9800X3D 89,800円、Ryzen 9 9950X 94,800円のまま（店頭は 57,800円・97,800円）。あと Core Ultra 9 285K の `socket` が `"LGA1700"` になっているが、Core Ultra 200S は LGA1851（ビルダーのソケット判定に影響しうる）
- **サイト的な価値**: 「9800X3D 6万円切り」は検索で伸びやすい話題。ゲーム向けCPUランキングの1位候補が一気に安くなったので、コスパ順位が変わるかも

### メモ（スプレッドシート対象外）
- GPU 価格: GAZLOG の GPU 価格まとめ（**2026-12-09 集計**、在庫ありの最安と30日変動）: RTX 5090 1,298,000円（+18.24%）、RTX 5080 319,800円（-3.62%）、RTX 5070 Ti 235,800円（+2.66%）、RTX 5070 149,980円（+0.12%）、RTX 5060 Ti 16GB 131,980円（-9.15%）、RTX 5060 Ti 8GB 93,800円（-2.07%）、RTX 5060 74,980円（-10.15%）、RTX 5050 64,045円（-5.77%）、RX 9070 XT 145,800円（-1.49%）、RX 9070 125,800円（0%）、RX 9070 GRE 91,204円（-3.79%）、RX 9060 XT 16GB 89,980円（-5.09%）、RX 9060 XT 8GB 74,800円（+12.93%）。Arc B580 は在庫ありの価格が引き続き未確認 https://gazlog.jp/entry/gpu-daily-charts/
  - 12/8 集計（昨日の回）比（%はこちらで計算）: RX 9060 XT 16GB 96,800円→89,980円（-7.0%）、RTX 5060 Ti 16GB 139,980円→131,980円（-5.7%）、RTX 5060 78,800円→74,980円（-4.8%）、RX 9070 GRE 93,800円→91,204円（-2.8%）。どれも10%未満
  - RTX 5060 の30日変動 -10.15% は 12/6 集計と同じ 74,980円に戻っただけなので、新しい値下がりではない
- ベンチマーク: PC Games Hardware（PCGH）の 2026年11月の再計測で、レイトレ有効15タイトル平均は WQHD で **RX 9070 が RTX 5070 を1.4%上回る**（発売時は RTX 5070 が8.7%上）。フルHDは RTX 5070 が1.1%上（発売時9.9%）。総合指数（RTX 5090=100）は RX 9070 48.1、RTX 5070 47.9。ドライバーの改善で差が縮んだ形。3DMark Time Spy の数値ではないので GPU シートには使えない（GAZLOG 12/10） https://gazlog.jp/entry/radeon-rx9070-close-rt-performance-to-rtx5070/
  - サイト的には「RX 9070 と RTX 5070 どっち」の比較ページに一言足せるネタ。価格は RX 9070 125,800円、RTX 5070 149,980円（上の GAZLOG 12/9 集計）
- Core Ultra Series 4 搭載ノート「HP EliteBook X G3i」などが発表（エルミタージュ 12/10、ノート向けなのでシート対象外） https://www.gdm.or.jp/pressrelease/2026/1210/664160
- 価格.com のグラボ新製品ニュースは 12/4 の ASUS「UGen Intel Arc Pro B70 32GB」（記録済み）が最新のまま https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- 確認できなかったもの: AKIBA PC Hotline! のビデオカードカテゴリ（11/28 時点の古いキャッシュしか取れず）、BENCHCORE の公開スプレッドシート CSV（この環境から docs.google.com に接続できない）。次回の注目: 9800X3D の 5万円台が続くか、12月後半のCPU価格、CES 2027（日本時間 1/6）に向けた発表

---

## 2026-12-09（水）

**新製品の国内発売・発売日確定はなし**。価格は RTX 5090 が値上がり、昨日の Arc B580 の値下がりは「在庫ありが確認できない」状態に戻った。

### Intel Arc B580 12GB：昨日の 66,480円は続いていない可能性
- 何があったか: GAZLOG の GPU 価格まとめ（**2026-12-08 集計**）で Arc B580 は在庫ありの価格が「未確認（判定保留）」。12/6 集計の 66,480円（昨日の回）の在庫は売り切れた可能性がある https://gazlog.jp/entry/gpu-daily-charts/
- サイトへの反映: 昨日の「`価格(円)` を 66,480 に直す候補」は**いったん保留がおすすめ**。在庫ありの価格がまた取れるまで据え置き
- 価格.com の B580 価格履歴は今回取得できず（取得の許可が出なかった）

### メモ（スプレッドシート対象外）
- 同じ GAZLOG まとめ（12/8 集計、在庫ありの最安と30日変動）: RTX 5090 **1,298,000円（+18.24%、値上がり）**、RTX 5080 319,800円（-3.62%）、RTX 5070 Ti 235,800円（+0.43%）、RTX 5070 149,980円（-1.87%）、RTX 5060 Ti 16GB 139,980円（+8.9%）、RTX 5060 Ti 8GB 93,800円（-2.07%）、RTX 5060 78,800円（-5.58%）、RTX 5050 64,045円（-5.77%）、RX 9070 XT 145,800円（-1.49%）、RX 9070 125,800円（0%）、RX 9070 GRE 93,800円（-1.05%）、RX 9060 XT 16GB 96,800円（0%）、RX 9060 XT 8GB 74,800円（**+12.93%**） https://gazlog.jp/entry/gpu-daily-charts/
  - 12/6 集計（昨日の回）比（%はこちらで計算）: RTX 5090 1,198,000円→1,298,000円（**+8.3%**）、RTX 5060 74,980円→78,800円（+5.1%）、RTX 5080 309,800円→319,800円（+3.2%）、RX 9060 XT 16GB 95,000円→96,800円（+1.9%）。ほかは変化なしか1%未満
  - RX 9060 XT 8GB の +12.93% は30日前の基準が安かったためで、価格は 12/2・12/6 と同じ 74,800円のまま。直近の値上がりではない
  - どれも値上がり方向なので価格列の変更提案はなし（RTX 5090 は品薄で上下が激しいので、直すかはらすく判断）
- 中国の卸価格: RTX 5000 シリーズの卸価格は 11/30 に下げ止まり、12/7 時点も据え置き（RTX 5070 約6,750〜7,000元、RTX 5060 Ti 16GB 約5,500〜5,800元、RTX 5060 Ti 8GB 約3,750〜3,850元、RTX 5060 約3,250〜3,400元、いずれも変動0%）。中国サプライチェーンの情報筋ベース（ニッチなPCゲーマー 12/8） https://www.nichepcgamer.com/archives/post-134648.html
- 見通し（報道ベース、確定情報ではない）: TSMC の GPU 製造価格が 2027年1〜3月から10〜15%上がる見通しで、国内店頭への反映は3〜4月ごろとの予想（GAZLOG 12/2、博板堂・工商時報の報道） https://gazlog.jp/entry/geforce-radeon-price-up-by-tsmc/
- ベンチマーク（リーク）: Nova Lake-S の「Core Ultra 9 4950K」とされる CPU が Geekbench に登場。Geekbench 5.2.2 でシングル 2,643／マルチ 28,588（Notebookcheck のデータベース比で Core Ultra 9 285K よりシングル約10%・マルチ約9%高い、Ryzen 9 9950X より3%・19%高い）。28コア、ベース3.4GHz、L3 36MB、Nova Lake-S のリファレンスマザー。発売前のチップで古い Geekbench なので参考程度（Notebookcheck 12/9）。PassMark ではないので CPU シートには使えない https://www.notebookcheck.net/Intel-Core-Ultra-9-4950K-Nova-Lake-proceshows-up-on-Geekbench-with-promising-CPU-performance.1472057.0.html
- Intel 公式: CES 2027 の基調講演は日本時間 **1月6日 8:00** から配信、「Core Ultra Series 4」を「まもなく登場」と予告。発売・レビュー解禁は2月下旬といううわさ（GAZLOG 12/2） https://gazlog.jp/entry/intel-nova-lake-s-teaser/
- 価格.com のグラボ新着（発売日順）・新製品ニュースは 12/3 発売の ASUS「UGEN-ARC-PRO-B70-32G」（記録済み）が最新のまま https://kakaku.com/pc/videocard/itemlist.aspx?pdf_so=d2 ／ https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/
- ITmedia PC USER の古田雄介さんの記事は 12/7「アキバPickUp！」（記録済み）が最新 https://www.itmedia.co.jp/author/137251/
- Ryzen 8000 新モデル（8695G など）の国内発売日・価格はまだ見つからず
- 確認できなかったもの: エルミタージュ（プレスリリース一覧・特価品・CPU価格表、いずれも取得失敗）、AKIBA PC Hotline! のカテゴリ一覧（古いキャッシュしか取れず）、価格.com の B580 価格履歴、ITmedia 自作カテゴリ。次回の注目: B580 の在庫ありが戻るか、RTX 5090 の値上がりが続くか、12月前半の「CPU価格」記事

---

## 2026-12-08（火）

**Intel Arc B580 の国内最安が下がった**（新製品の国内発売・発売日確定はなし）。

### Intel Arc B580 12GB：最安が 6万円台に
- 何があったか: GAZLOG の GPU 価格まとめ（**2026-12-06 集計**、在庫ありの最安）で Arc B580 は **66,480円**、30日変動 **-14.78%**。12/2 集計では在庫ありの価格が取れず、直近記録は 78,012円（11/21）だった（12/4 の回）。このまとめで10%以上の値下がりは B580 だけ https://gazlog.jp/entry/gpu-daily-charts/
- 価格.com の ASRock「Intel Arc B580 Challenger 12GB OC」は **12/5 に最安 59,980円**（前日比 -25,360円）。1店の出品価格の可能性があり、いつまで続くかは不明 https://kakaku.com/item/K0001665848/pricehistory/
- 背景: 11/2 時点で約49,800円→72,763円に値上がりし、在庫も減っていた（B580 生産終了のうわさは X の leaker 発で、公式ではない。GAZLOG 11/4） https://gazlog.jp/entry/intel-arc-b580-might-be-going-to-arc-pro/
- サイトへの反映: GPU シートに Arc B580 の行があれば、`価格(円)` を **66,480**（GAZLOG 12/6 在庫あり最安）に直す候補。行がない場合、3DMark Time Spy の出典を今回は取っていないので行まるごとの CSV は書かない（スコア空だと表示されないため）。セール的な一時値下げの可能性もあるので、数日様子を見てからでもOK

### メモ（スプレッドシート対象外）
- 同じ GAZLOG まとめ（12/6 集計）のほかのモデル: RTX 5090 1,198,000円（30日 +9.13%）、RTX 5080 309,800円（-6.63%）、RTX 5070 Ti 235,800円、RTX 5070 149,980円、RTX 5060 Ti 16GB 139,980円（**+16.67%、値上がり**）、RTX 5060 Ti 8GB 93,800円、RTX 5060 74,980円（-9.66%）、RTX 5050 64,045円、RX 9070 XT 145,800円、RX 9070 125,800円、RX 9070 GRE 93,800円、RX 9060 XT 16GB 95,000円、RX 9060 XT 8GB 74,800円。12/2 集計比で RTX 5060 は 79,800円→74,980円（-6.0%、%はこちらで計算）で10%未満 https://gazlog.jp/entry/gpu-daily-charts/
- アキバの様子（ITmedia PC USER「アキバPickUp！」12/7）: ハイエンドGPUは街全体で品薄、RTX 5070 Ti 以上の単品が払底している店もある。ハイエンドGPUは PC 一式で買われることがほとんど（TSUKUMO eX.）。TSUKUMO eX. は RTX 5090 に 1300W 電源をオマケで付ける施策。個別の円価格は本文になし https://www.itmedia.co.jp/pcuser/articles/2612/07/news068.html
- うわさ: Raptor Lake Next の製品名は「Core 7 2700」（8P+12E、65W、最大5.5GHz）、「Core 5 2650K」（8P+8E、125W、最大5.4GHz）、「Core 5 2400／2400F」（6P+4E、65W）など4桁名で、Ultra なし・DDR4 対応。リーカー Jaykihn 氏の情報で Intel の公式発表ではない。発売は2027年見込み、価格の話はなし（ニッチなPCゲーマー 12/7） https://www.nichepcgamer.com/archives/post-134642.html
- Ryzen 8000 新モデル（8695G など7製品）の国内発売日・価格はまだ未発表のまま（検索で見つかるのは 12/2 時点の記事のみ） https://gaming-st.com/cpu/ryzen-7-8695g-specs-japan-release/
- 価格.com のグラボ新着（発売日順）は 12/4 発売の ASUS「UGEN-ARC-PRO-B70-32G」（記録済み）が最新で、12/5 以降の新製品なし https://kakaku.com/pc/videocard/itemlist.aspx?pdf_so=d2
- AKIBA PC Hotline!「CPU価格」は 11/26 の「11月後半」（11/14〜21 調査）が最新で、12月前半分はまだ見つからず https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2158919.html
- 12/7〜12/8 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず
- 確認できなかったもの: GAZLOG トップ、PC Watch のバックナンバー（今回は取得の許可が出ず）、エルミタージュの特価品情報（取得失敗）、BENCHCORE の公開スプレッドシート CSV（この環境から読めず、B580 の行があるかは未確認）。次回の注目: B580 の価格が続くか、12月前半の「CPU価格」記事、Ryzen 8000 新モデルの国内発売

---

## 2026-12-07（月）

**動きなし**（12/5〜12/7 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの店頭相場の10%以上の値下がりは見つからず。12/6 の回は記録なし、今回まとめて確認）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- うわさ: Intel「Core Ultra シリーズ4」（Nova Lake）のロゴとされる画像が Weibo（笔电情报站）に投稿。「Core Ultra X9／X7／X5」と、Ultra なしの「Core 9／7／5」の2種類。本物かは不明で、仕様・価格・発売日の話はなし。Intel は CES 2027（1月）で Nova Lake を発表予定（ニッチなPCゲーマー 12/6） https://www.nichepcgamer.com/archives/post-134617.html
- Amazon ブラックフライデー本セールは **12/7（月）23:59 まで**。RTX 5060 などが対象と書かれているが、記事に価格は載っていない（ニッチなPCゲーマー 12/6）。期間限定なので価格列は引き続き据え置き https://www.nichepcgamer.com/archives/post-134189.html
- 参考（個人運営の価格トラッカー、中央値ベース）: ガデログの GPU 価格まとめ（**2026-12-07 時点**）で新品の最安は RTX 5060 82,800円、RTX 5060 Ti 8GB 94,780円、RTX 5060 Ti 16GB 148,000円、RTX 5070 154,800円、RTX 5050 60,349円、RX 9060 XT 16GB 91,316円。新品中央値の週間変動（11/30→12/7）はすべて10%未満で、最大は RX 9060 XT 16GB の **+9.5%**（133,030円→145,660円、値上がり） https://pc.gadelog.com/price/gpu/
  - 12/4 の回の GAZLOG（12/2 集計）より RTX 5070 最安は 149,980円→154,800円、RTX 5060 は 79,800円→82,800円と少し高い（出典が違うので単純比較はできない）
- PC Watch の 12/5〜12/7 の記事に CPU・グラボ単体の新製品・価格記事はなし（M5 Ultra 搭載 Mac Studio のレビュー、AWS Trainium のコラムなど） https://pc.watch.impress.co.jp/backno/top/index.html
- ITmedia PC USER 自作カテゴリの新着は 12/5 の「アキバ速報」（12/5 の回で記録済み）が最新 https://www.itmedia.co.jp/pcuser/subtop/diy/index.html
- Ryzen 8000 新モデル（8695G など）の国内発売日・価格はまだ出ていない（検索で見つかるのは 12/2 前後の発表記事のみ）
- 12/5〜12/7 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず
- 確認できなかったもの: GAZLOG のトップと GPU 価格まとめ、4Gamer ハードウェアのニュース一覧、エルミタージュの CPU 価格表（いずれも今回は取得できず）。エルミタージュのトップと価格.com グラボ新製品ニュースは古いキャッシュしか取れず。次回の注目: 12月前半の AKIBA PC Hotline!「CPU価格」記事、Ryzen 8000 新モデルの国内発売、Amazon セール終了後の価格戻り

---

## 2026-12-05（土）

**動きなし**（12/4〜12/5 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの店頭相場の10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- RTX 5090 のアキバ店頭: ドスパラ秋葉原本店が Palit「GeForce RTX 5090 GameRock」を再入荷、価格は **118万円**（以前の「100万円切り」から値上がり）。在庫ありの多くは **約150万円前後**で、複数店が価格表から RTX 5090 のカテゴリーを外している。TSUKUMO eX. は再入荷の見通し立たずとのこと（ITmedia PC USER「アキバ速報」12/5）。12/2 集計の GAZLOG 最安 1,219,000円（12/4 の回）より 118万円は約3%安いだけで（%はこちらで計算）、値下がりの流れではないので通知しない。価格列を直すかはらすく判断 https://www.itmedia.co.jp/pcuser/articles/2612/05/news006_2.html
  - 同記事: ASUS「UGen Intel Arc Pro B70」（12/3 の回で記録済み）の店頭価格は **35万5000円弱**。Ryzen 5 5500F はボックス版 **約1.7万円**（11/27 発売、既出） https://www.itmedia.co.jp/pcuser/articles/2612/05/news006.html
- Intel がワークステーション向け「Arc Pro B65 Super」を発表（12/3 現地時間）。Xe² コア20基、32GB GDDR6（最大608GB/s）、最大2.75GHz、TBP 260W。価格・国内発売時期は未定。業務・AI向けで 3DMark の出典もないので GPU シートには追加しない（エルミタージュ 12/4） https://www.gdm.or.jp/pressrelease/2026/1204/663285
- うわさ: 「Raptor Lake Next」は Nova Lake デスクトップと同じイベントで登場し、どちらも CES では発売しないとの話（リーカー Jaykihn 氏の X 投稿、Club386 12/3）。Raptor Lake Next は DDR4／DDR5 両対応、8P+12E で 65W のモデルなどがあるとされる。Intel の公式発表ではない。2月にプレス向けの Nova Lake イベントがあるといううわさとも整合 https://www.club386.com/intel-raptor-lake-next-launches-with-nova-lake/ ／ https://x.com/jaykihn0/status/2128514908115411017
- 4Gamer ハードウェアの 12/4 分は「GPD WIN Mini Ultra」（Arc G3 Extreme 搭載の携帯ゲームPC、税込31万8000円、2027/2/5 発売予定）のみで、CPU・グラボ単体の記事やベンチマークはなし https://www.4gamer.net/games/409/G040961/20261204039/
- 12/4〜12/5 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず
- 確認できなかったもの: エルミタージュの「【12月4日取材分】CPU価格表」（12/5 更新、本文が取得できず） https://www.gdm.or.jp/price/cpu/ 、GAZLOG の GPU 価格まとめ（今回は取得できず）、VideoCardz の Raptor Lake Next 記事本文。Ryzen 8000 新モデル（8695G など）の国内発売日はまだ見つからず。次回の注目: エルミタージュ CPU 価格表の中身、12月前半の AKIBA PC Hotline!「CPU価格」記事、Ryzen 8000 新モデルの国内発売、Amazon セール終盤（〜12/7）

---

## 2026-12-04（金）

**動きなし**（12/3〜12/4 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、人気モデルの店頭相場の10%以上の値下がりは見つからず）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- RTX 5090 の国内最安が **1,219,000円**（GAZLOG の GPU 価格まとめ、**2026-12-02 集計**、在庫ありの最安）。30日変動は **+11.04%** で、このまとめで10%以上動いたのは 5090 だけ。11/9 のドスパラ最安 1,098,000円（AUTOMATON、11/27 の回に記録）と比べても +11.0%（%はこちらで計算）。値上がりで、しかも120万円台のフラッグシップなので通知はしない。シートの RTX 5090 の価格列を直すかはらすく判断（3DMark Time Spy の出典を今回は取っていないので、行まるごとの CSV は書かない） https://gazlog.jp/entry/gpu-daily-charts/
  - 同じまとめのほかのモデル（12/2 集計）: RTX 5080 319,800円、RTX 5070 Ti 234,800円、RTX 5070 149,980円（30日 -4.35%）、RTX 5060 Ti 16GB 143,980円、RTX 5060 Ti 8GB 94,780円、RTX 5060 79,800円、RTX 5050 59,800円、RX 9070 XT 145,900円、RX 9070 125,800円、RX 9070 GRE 90,710円、RX 9060 XT 16GB 95,800円（+6.68%）、RX 9060 XT 8GB 74,800円（-5.53%）。Arc B580 は在庫ありの価格が取れず（直近記録 78,012円、11/21）
- うわさ: Nova Lake-S の 52 コア版は「Core Ultra 9 4990X BFC」（P16+E32+LP-E4）、44 コア版は「4980X BFC」（P16+E24+LP-E4）。4990X BFC の登場は2027年5月末〜9月、28コア版の 4970K BFC は2027年1月下旬〜3月の予定とされる。元はリーカー OneRaichu 氏の X 投稿で、Intel の公式発表ではない。価格の話はなし（GAZLOG 12/3、ニッチなPCゲーマー 12/3） https://gazlog.jp/entry/intel-novalake-bfc-dual-chip-lineup/ ／ https://www.nichepcgamer.com/archives/post-134484.html
- うわさ: Zen 6 デスクトップ「Olympic Ridge」のファームウェアから、CCD ごとの個別OCやコア単位のクロック下限などの機能が見つかったとの話（HYDRA 開発者の解析、Tom's Hardware 12/2）。発売時期・性能の数値はなし https://www.tomshardware.com/pc-components/cpus/leaked-amd-zen-6-olympic-ridge-overclocking-features-reveal-per-chiplet-control-and-individual-core-clock-floors-potentially-significant-features-for-stability-and-higher-overclocking-limits
- アキバ店頭（AKIBA PC Hotline!「アキバお買い得価格情報（速報版）」12/4 公開、12/3 調査）: 単体CPU・グラボの特価は載っておらず、完成品PCと中古ノートのみ。MSI が指定の RTX 5070 Ti／5070／5060 Ti／5060 購入で先着200名に Steam ウォレット 10,000円分のキャンペーン（12/1〜12/31）。値下げではないので価格列は触らない https://akiba-pc.watch.impress.co.jp/docs/sale/2161797.html
- PC Watch「本日みつけたお買い得品」に「VRAM 16GBのRadeon RX 9060 XTビデオカードが約4万7千円引き」（12/3）。本文が取得できず、製品・実売価格・何からの値引きかが未確認なので数字は使わない https://pc.watch.impress.co.jp/docs/news/todays_sales/2161430.html
- メモリ高騰の特集（PC Watch 12/4）: DDR5 48GB×2 が2025年夏の8倍超で31万円。CPU・グラボ単体の価格の話はなし https://pc.watch.impress.co.jp/docs/topic/feature/2161822.html
- 12/3〜12/4 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず（4Gamer ハードウェアの 12/3 分にもCPU・グラボの記事なし） https://www.4gamer.net/indextop/hw_news.html
- 確認できなかったもの: エルミタージュ秋葉原のニュース一覧・CPU タグ一覧（取得できず）、AKIBA PC Hotline! のニュース一覧（取得できず）、価格.com グラボ新製品ニュース。12月前半の AKIBA PC Hotline!「CPU価格」記事は検索ではまだ見つからず。Ryzen 8000 新モデル（8695G など）の国内発売日の情報もまだなし。次回の注目: 12月前半の「CPU価格」記事、Ryzen 8000 新モデルの国内発売、Amazon セール終盤（〜12/7）

---

## 2026-12-03（木）

**動きなし**（12/2〜12/3 にゲーム向けデスクトップCPU・グラボの国内発売、発売日確定、店頭相場の10%以上の変動は見つからず）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- 前回の宿題: Ryzen 5 8495GE の TDP は **35W** で確定扱いでOK。StorageReview（12/2）の表も 35W で、エルミタージュと一致（Tom's Hardware の 65W が誤り）。同記事によると AMD は製品ページを追加しただけで正式発表はしておらず、価格・発売日は未公開。法人向けの Ryzen 7 PRO 8695G（65W）も同時に追加されていた。キャッシュ容量はここにも載っていない https://www.storagereview.com/news/amd-ryzen-8000-desktop-processors-8695g-8595g-am5?amp=
- ワークステーション向けグラボの国内発売が2件（AI・業務用で 3DMark の出典もないので GPU シートには追加しない）
  - ASUS「UGen Intel Arc Pro B70」（32GB GDDR6 ECC、Xeコア32基）が **12/4 発売**、市場想定売価 **354,800円**（エルミタージュ 12/3） https://www.gdm.or.jp/pressrelease/2026/1203/663041
  - ASRock「Intel Arc Pro B65 Creator 32GB」がアキバに入荷、店頭価格 **289,800円**（AKIBA PC Hotline! 12/3。価格.com では 11/27 発売で記録済み） https://akiba-pc.watch.impress.co.jp/docs/news/news/2161394.html
- Intel の CES 2027 基調講演は **日本時間 1/6（水）朝8時〜**（Intel が 11/30 に案内）。「Core Ultra シリーズ4」（Nova Lake-S とみられる）が披露される見込み。店頭発売かレビュー解禁は2月下旬という予想は GAZLOG の推測で、公式ではない（GAZLOG 12/2） https://gazlog.jp/entry/intel-nova-lake-s-teaser/
- うわさ: TSMC が GeForce RTX 50／Radeon RX 9000 の GPU 製造価格を2027年1〜3月から10〜15%上げるとの報道（博板堂・工商時報、どちらも未確認）。店頭への反映は3〜4月ごろで、記事の試算では RTX 5070 の平均価格が約15.9万円→約17.5〜18.2万円。試算は記事筆者によるもので実際の値上がりではない（GAZLOG 12/2） https://gazlog.jp/entry/geforce-radeon-price-up-by-tsmc/
- うわさ: GeForce RTX 60（Rubin）の発売日程が決まり始め、2028年登場か（GAZLOG 12/2、The FPS Review 12/2） https://gazlog.jp/entry/geforce-rtx-6000-with-4-gpu/ ／ https://thefpsreview.com/2026/12/02/its-rumored-that-nvidias-consumer-rubin-gpus-aka-rtx-60-series-now-have-schedules-and-we-should-be-optimistic-about-a-2028-release
- GAZLOG の価格ティッカー（12/2表示）: RTX 5070 最安 149,980円（12/1 の 148,500円から +1.0%）、RX 9070 XT 最安 145,900円（前日比 0.0%）。大きな動きなし https://gazlog.jp/
- 12/2〜12/3 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず。4Gamer ハードウェアの 12/2〜3 分も GeForce 621.47 ドライバの記事のみ https://www.4gamer.net/hardware/
- 確認できなかったもの: AKIBA PC Hotline! のPCパーツ一覧・「相場調査」一覧、価格.com グラボ新製品ニュース、GAZLOG の GPU 価格まとめ（いずれも今回はこの環境から取得できず）。12月前半の「CPU価格」記事が出ているかは未確認。次回の注目: 12月前半の AKIBA PC Hotline!「CPU価格」記事、Ryzen 8000 新モデルの国内発売日、Amazon セール終盤（〜12/7）

---

## 2026-12-02（水）

### 1. AMD が AM5 向け Ryzen 8000 の新モデル7製品を発表（国内の発売日・価格は未定）★
- **何があった**: AMD が12月1日（現地時間）、Socket AM5 用の Ryzen 8000 シリーズ新モデル7製品の情報を公開。いずれも既存モデルよりブーストの最大クロックが100MHz低い（エルミタージュ秋葉原）。価格・一般販売開始日は未発表で、Tom's Hardware は「箱売り（リテール）で出るとみられる」としている。エルミタージュは「現時点で国内での発売日や価格はアナウンスされていない」
- **仕様**（コア/スレッド・最大クロック・内蔵GPU・TDP はエルミタージュ、ベースクロックと NPU は Tom's Hardware の表から）:

  | モデル | コア/スレッド | ベース/最大 | 内蔵GPU | TDP | NPU |
  |---|---|---|---|---|---|
  | Ryzen 7 8695G | 8/16 | 4.1/5.0GHz | Radeon 780M | 65W | 16 TOPS |
  | Ryzen 7 8695F | 8/16 | 4.0/4.9GHz | なし | 65W | 16 TOPS |
  | Ryzen 5 8595G | 6/12 | 4.2/4.9GHz | Radeon 760M | 65W | 16 TOPS |
  | Ryzen 5 8495G | 6/12 | 3.4/4.9GHz | Radeon 740M | 65W | なし |
  | Ryzen 5 8495GE | 6/12 | 3.3/4.9GHz | Radeon 740M | 35W | なし |
  | Ryzen 5 8395F | 6/12 | 4.1/4.6GHz | なし | 65W | なし |
  | Ryzen 3 8295GE | 4/8 | 3.4/4.8GHz | Radeon 740M | 35W | なし |

  - 出典間の食い違い: Ryzen 5 8495GE の TDP（エルミタージュ 35W／Tom's Hardware の表 65W）。ほかの GE モデルが 35W なので 35W のほうが自然だが、AMD 公式の製品ページは今回見つけられず未確認
  - キャッシュ容量はどちらの記事にも載っていない
- **出典**:
  - エルミタージュ秋葉原「AMD、Ryzen 8000シリーズの新モデル『Ryzen 7 8695G』など計7製品の情報公開」(2026/12/2) https://www.gdm.or.jp/pressrelease/2026/1202/662914
  - Tom's Hardware「AMD launches new Ryzen 8000 APUs for the AM5 socket」(2026/12/1) https://www.tomshardware.com/pc-components/cpus/amd-launches-new-ryzen-8000-apus-for-the-am5-socket-ryzen-7-8695g-includes-eight-zen-4-cores-radeon-780m-igpu-and-npu
  - 参考（本文は取得できず未確認）: TechPowerUp https://www.techpowerup.com/355393/amd-expands-ryzen-8000-with-ryzen-7-8695g-and-six-more-zen-4-skus
- **スプレッドシート**: **今は追加しない**。PassMark スコアも国内価格もまだないので、行を入れてもサイトに表示されない（`score > 0` の行だけ読み込むため）。国内発売＋PassMark が出たら、上の表の値で CPUシートの行を作る（`ソケット` 列があれば `AM5`）
- **サイト的な価値**: 「8695G」「8700G との違い」で検索が出るタイミングは国内発売日。今は発売待ち。既存の Ryzen 5 8500G／8600G は 11/28 の回で値上がりを記録しているので、新モデルの価格次第でコスパ順位が動く

### その他（スプレッドシート対象外）
- PowerColor「Radeon AI PRO R9700」（AI PRO R9700 32G-B、32GB GDDR6、ブロワーファン）が発売、店頭価格 **369,000円**。AI・ワークステーション向けで、GPU シートの 3DMark Time Spy の出典もないため追加提案なし（AKIBA PC Hotline! 12/2） https://akiba-pc.watch.impress.co.jp/docs/news/news/2161017.html
- Intel が「Core Ultra シリーズ4」のカウントダウン動画を公式Xで公開（12/1 米国時間）。中身は「arriving soon」のみで、仕様・価格・発売日なし。PC Watch は例年どおり1月の CES で発表されると予想（PC Watch 12/2） https://pc.watch.impress.co.jp/docs/news/2161100.html
- Intel が第14世代 Core（i9-14900〜i3-14100F、Intel Processor 300 の計10モデル）の付属クーラーを変更、新クーラー同梱品の出荷は 2027/1/22 から。価格の話はなし（エルミタージュ 12/2） https://www.gdm.or.jp/pressrelease/2026/1202/662924
- GAZLOG の GPU 価格まとめ（**2026-12-01 集計**、国内最安）: RTX 5070 148,500円、RX 9070 XT 145,900円（11/30 のティッカー 148,000円から -1.4%、%はこちらで計算）、RTX 5080 319,800円、RTX 5070 Ti 234,800円、RTX 5060 Ti 16GB 143,980円、RTX 5060 79,800円、RX 9060 XT 16GB 95,800円、RX 9070 GRE 90,710円。30日変動はすべて ±8% 未満で、10%以上動いたものはなし https://gazlog.jp/entry/gpu-daily-charts/
- 12/1〜12/2 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず（ノート向け Zen 6「Medusa Point」の Geekbench リークはあり、デスクトップではないので対象外）
- 確認済みで新着なし: 価格.com グラボ新製品ニュース（最新は 11/27 のまま）、PC Watch「本日みつけたお買い得品」12/2 分（RTX 5070 搭載ノートなど、単体パーツはなし） https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/ ／ https://pc.watch.impress.co.jp/docs/news/todays_sales/2161070.html
- 確認できなかったもの: AKIBA PC Hotline!「RyzenシリーズやDDR5メモリなどがお得！Amazonブラックフライデー」(12/1) の本文（取得できず） https://akiba-pc.watch.impress.co.jp/docs/sale/online_shopping/2160591.html 。Amazon 本セール中の Ryzen 価格は 12/1 の回の数値が最新。次回の注目: 12月前半の AKIBA PC Hotline!「CPU価格」記事、Ryzen 8000 新モデルの国内発売日

---

## 2026-12-01（火）

**動きなし**（11/30〜12/1 に新しいデスクトップCPU・グラボの国内発売、発売日確定、店頭相場の10%以上の変動は見つからず）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- Amazon BF本セール（11/30〜12/7）の価格を fpsjp で再確認（**2026/11/30 07:23時点**）。前回（11/29 07:23時点）からの動きは小さく、10%以上動いたCPU・グラボはなし。期間限定なので価格列は引き続き据え置き
  - Ryzen 9 9900X 64,192円 → **68,746円**（+7.1%、セール幅が縮小）、Ryzen 7 9850X3D 71,724円 → 72,410円、Ryzen 5 9600X 35,376円 → 35,428円、Core Ultra 7 265K 46,453円 → 46,260円、Core Ultra 7 270K Plus 51,235円 → 50,621円（%はこちらで計算）
  - 据え置き: Ryzen 9 9900X3D 89,889円、Ryzen 7 9800X3D 64,620円、Ryzen 7 9700X 44,820円、RTX 5060（MSI VENTUS 2X OC）79,800円
  - 新たに掲載: Core Ultra 5 250KF Plus 32,929円（参考価格 41,930円）。前回あった Ryzen 9 9950X と Core Ultra 5 250K Plus は今回の一覧から外れていた
  - 出典: EAA FPS News「【ブラックフライデー2026】Amazonでセール中のPCパーツ37品まとめ」(2026/11/30更新) https://fpsjp.net/archives/587758
- GAZLOG の価格ティッカー（11/30）: RTX 5070 最安 148,500円（前日比 -1,300円）、RX 9070 XT 最安 148,000円（前日比 0.0%）。日次スナップショットで大きな動きなし https://gazlog.jp/
- うわさ: Intel Razor Lake-S の P-Core 12コア版はキャッシュ120MB、8+16版は144MBのまま（GAZLOG 11/30）。発売時期・価格の話ではない https://gazlog.jp/entry/intel-razor-lake-s-12p-model-120mb-bllc/
- 話題: 焼損した RTX 5090（ZOTAC）がメルカリで50万700円で取引（GAZLOG 12/1）。中古ジャンク品で国内相場の話ではない https://gazlog.jp/entry/junk-geforce-rtx-5090-sold-at-500k-yen/
- 確認済みで新着なし: AKIBA PC Hotline! のPCパーツ一覧（12/1分はメモリ・ケース・冷却・SSDのみ、CPUカテゴリの最新は 9/9）、価格.com グラボ新製品ニュース（最新は 11/27 の ASUS DUAL-RTX5070-12G-EVO）、AKIBA PC Hotline!「相場調査」（最新CPU記事は 11/26 で記録済み）
  - https://akiba-pc.watch.impress.co.jp/category/pcparts/ ／ https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/ ／ https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/index.html
- 11/30〜12/1 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず
- 確認できなかったもの: ニッチなPCゲーマーのトップ（取得できず）、PC Watch「本日みつけたお買い得品」の 11/30〜12/1 分。次回の注目: 12月前半の AKIBA PC Hotline!「CPU価格」記事、Amazon セール終盤（〜12/7）の価格

---

## 2026-11-30（月）

### 1. Amazonブラックフライデーで Ryzen が店頭最安より1〜2割安い（一時的な値下がり）★
- **何があった**: 11/28 の回で「アキバ店頭では Ryzen が値上がり」と書いたが、Amazon のBFセール（先行 11/27〜29、本セール 11/30〜12/7）では人気の Ryzen が店頭最安（AKIBA PC Hotline!、11/21調査）を10〜19%下回っている。価格は fpsjp が **2026/11/29 07:23 時点**として載せているもの（Amazon価格なので変動あり）
- **店頭最安との比較**（店頭は 11/28 の回に載せた値。%はこちらで計算）:

  | モデル | Amazonセール価格 | Amazon参考価格 | 店頭最安(11/21) | 店頭比 |
  |---|---|---|---|---|
  | Ryzen 9 9900X | 64,192円 | 81,618円 | 78,970円 | -18.7% |
  | Ryzen 5 9600X | 35,376円 | 45,658円 | 41,800円 | -15.4% |
  | Ryzen 9 9900X3D | 89,889円 | 116,971円 | 102,690円 | -12.5% |
  | Ryzen 7 9850X3D | 71,724円 | 93,739円 | 81,800円 | -12.3% |
  | Ryzen 7 9800X3D（Amazon.co.jp限定品） | 64,620円 | 93,738円 | 71,800円 | -10.0% |
  | Ryzen 7 9700X（Amazon.co.jp限定品） | 44,820円 | 51,315円 | 44,800円 | ±0 |
  | Core Ultra 7 265K | 46,453円 | 53,061円 | 44,980円 | +3.3%（店頭のほうが安い） |

  - そのほか（店頭比較なし）: Ryzen 9 9950X 96,955円、Core Ultra 7 270K Plus 51,235円、Core Ultra 5 250K Plus 35,624円、GeForce RTX 5060（MSI VENTUS 2X OC）79,800円
  - ちもろぐは Ryzen 7 9800X3D（正規代理店品）がクーポンで **59,120円**（ポイント込み実質5.6万円）、「直近1〜2年のセールと比べて類を見ない安さ」と紹介。ただしこの数値はページ後半の要約経由で本文を直接確認できていない＋クーポンは出たり消えたりするので参考扱い
  - 数値が出典間で食い違うもの: Core Ultra 7 270K Plus（fpsjp 51,235円／ちもろぐ 49,280円）
- **出典**:
  - EAA FPS News「【ブラックフライデー2026】Amazonでセール中のPCパーツ40品まとめ」(2026/11/27公開、11/29更新) https://fpsjp.net/archives/587758
  - ちもろぐ「2026年のAmazonブラックフライデー」(2026/11/27公開、11/29更新) https://chimolog.co/amazon-bf-2026/
  - 店頭最安: AKIBA PC Hotline!「11月後半のCPU価格」(2026/11/26) https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2158919.html
- **スプレッドシート**: 変更提案なし（12/7までの期間限定セール価格なので価格列は据え置き。11/28 の回の価格更新提案はそのまま有効）
- **サイト的な価値**: 「9800X3D 安い」「ブラックフライデー CPU」の検索が今週いちばん伸びるタイミング。ランキングページに「12/7までAmazonセールで店頭より安い」みたいな一言を出せると刺さりそう（シートは触らずにページ側の注記で）

### その他（スプレッドシート対象外）
- 新しいデスクトップCPU・グラボの国内発売・発売日確定は 11/28〜30 には見つからず。AKIBA PC Hotline! の週末まとめ（11/30、11/23〜29分）で取り上げられたCPUは 11/27 の Ryzen 5 5500F だけ（記録済み） https://akiba-pc.watch.impress.co.jp/docs/news/news/2160201.html
- ミニPCの発売: MINISFORUM M2 PRO（Core Ultra X7 358H）、GMKtec の Ryzen AI Max+ PRO 搭載機（125万円）。単体CPUではないので対象外 https://akiba-pc.watch.impress.co.jp/docs/news/news/2160219.html ／ https://akiba-pc.watch.impress.co.jp/docs/news/news/2160206.html
- うわさ・予定: RDNA 5 Radeon は Linux 対応が早く進んでいて発売は予定どおり2027年後半か（GAZLOG 11/28） https://gazlog.jp/entry/amd-rdna5-linux-driver-fast-pace/ 、RTX 5090 の中国での買い集めは続く見通し（GAZLOG 11/29） https://gazlog.jp/entry/blackwell-gpu-banned-rtx5090-demand/
- 11/28〜30 に話題になったデスクトップCPU・GPUのベンチマーク結果は見つからず
- 確認できなかったもの: PC Watch「本日みつけたお買い得品」の 11/29〜30 分、Amazon 本セール（11/30〜）開始後の価格。次回は本セール中の価格と、12月前半の AKIBA PC Hotline!「CPU価格」記事を見る

---

## 2026-11-29（日）

**動きなし**（新しいデスクトップCPU・グラボの国内発売、発売日確定、店頭相場の10%以上の変動は見つからず）。スプレッドシートの変更提案なし。

### メモ（スプレッドシート対象外）
- Amazonブラックフライデー先行セール（〜11/29 23:59、本セールは 11/30 0:00〜12/7 23:59）で ASUS Dual GeForce RTX 5070 12GB GDDR7 OC Edition が **151,309円**（Amazonの参考価格 187,676円から約19%引き）。参考価格はAmazon表示の値で店頭相場との比較ではない＋期間限定なので価格列は更新しない。セール全体の記事はCPU・グラボの個別価格を載せていない
  - 電撃オンライン (2026/11/28) https://dengekionline.com/article/202611/95362
  - ニッチなPCゲーマー (2026/11/29) https://www.nichepcgamer.com/archives/post-134187.html
- AKIBA PC Hotline! のグラボ記事は 11/28 の DLSS 5 レビュー（ホグワーツ・レガシー、RTX 5070で検証）が最新。新製品・価格の記事ではない https://akiba-pc.watch.impress.co.jp/docs/parts_review/showcase/2160024.html
- Intel Razor Lake-AX のES品とされる写真リーク（オンパッケージメモリ最大128GB、11/27）とメモリ構成のうわさ（11/28）。デスクトップ向けかは不明で、うわさ段階 https://www.nichepcgamer.com/archives/post-134293.html ／ https://www.nichepcgamer.com/archives/post-134323.html
- GIGABYTE製グラボ環境でゲームがカクつく不具合、原因は GIGABYTE Control Center と GeForce ドライバ（11/29、対処法あり） https://www.nichepcgamer.com/archives/post-134352.html
- 確認できなかったもの: AKIBA PC Hotline! トップと PC Watch の記事一覧はこの環境から取得できず。週末のアキバ店頭特価（11/28〜29調査分）は未確認なので、明日以降の回で拾う
- 次回の注目: 11/30 からの Amazon 本セール、12月前半の AKIBA PC Hotline!「CPU価格」記事（Ryzen 値上がりが続くか）

---

## 2026-11-28（土）

### 1. CPU国内価格: Core Ultra 5 245K が初の3万円割れ、Ryzenは軒並み値上がり ★
AKIBA PC Hotline! の「11月後半のCPU価格」（11/26公開、調査日 11/14〜11/21、アキバ店頭の**最安値・税込**）。比較対象は前回調査（10/31〜11/7）。
- **何があった**: Intel Core Ultra 200S が値下がり、AMD Ryzen は値上がりが目立つ。245K が3万円を割るのは今回が初めて（記事より）。Ryzen 5 9600 が 9600X より高くなる逆転も起きている
- **10%前後以上動いた主なモデル**（前回価格と%は記事の「前回比」から計算）:

  | モデル | 今回最安 | 前回比 | 前回 | 変化率 |
  |---|---|---|---|---|
  | Core Ultra 5 245K | 29,980円 | -3,000 | 32,980円 | -9.1% |
  | Core Ultra 7 265K | 44,980円 | -4,820 | 49,800円 | -9.7% |
  | Ryzen 9 9900X3D | 102,690円 | -10,110 | 112,800円 | -9.0% |
  | Ryzen 7 8700F | 34,980円 | +12,000 | 22,980円 | +52.2%（在庫ショップ減少、3店のみ） |
  | Ryzen 5 9600 | 42,580円 | +10,000 | 32,580円 | +30.7% |
  | Ryzen 9 9900X | 78,970円 | +15,170 | 63,800円 | +23.8% |
  | Ryzen 7 9850X3D | 81,800円 | +11,750 | 70,050円 | +16.8% |
  | Ryzen 5 7600 | 36,480円 | +4,880 | 31,600円 | +15.4% |
  | Ryzen 5 8500G | 28,980円 | +3,480 | 25,500円 | +13.6% |
  | Ryzen 5 8600G | 36,800円 | +3,670 | 33,130円 | +11.1% |
  | Ryzen 7 9800X3D | 71,800円 | +6,000 | 65,800円 | +9.1% |

  - 変化なし: Ryzen 7 9700X 44,800円、Ryzen 5 9600X 41,800円、Ryzen 7 7800X3D 54,800円、Ryzen 5 5600 19,980円 など
  - 値上がりの理由は記事に書かれていない（8700F と Core Ultra 9 285 だけ「在庫ショップ数の減少」と記載）
- **出典**:
  - AKIBA PC Hotline!「『Core Ultra 5 245K』が初の3万円割れ、Ryzenは値上がりの動きが目立つ [11月後半のCPU価格]」(2026/11/26) https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2158919.html
  - 前回分: AKIBA PC Hotline!「11月前半のCPU価格」(2026/11/12) https://akiba-pc.watch.impress.co.jp/docs/price/monthly_repo/2155701.html
- **スプレッドシート（CPUシート）の価格更新提案**: シートに該当行がある場合、**`価格(円)` 列だけ**を下の値に直す（スコアなど他の列は既存のまま。`コスパ指数` は既存の式で再計算）。行がない場合は追加しない（出典つきのスコアを今回取っていないため）
  ```csv
  CPU名,価格(円)
  Core Ultra 5 245K,29980
  Core Ultra 7 265K,44980
  Ryzen 9 9900X3D,102690
  Ryzen 7 8700F,34980
  Ryzen 5 9600,42580
  Ryzen 9 9900X,78970
  Ryzen 7 9850X3D,81800
  Ryzen 5 7600,36480
  Ryzen 5 8500G,28980
  Ryzen 5 8600G,36800
  Ryzen 7 9800X3D,71800
  ```
  - 注意: アキバ店頭の最安値（2〜6店）で、調査は 11/21 時点。11/30〜のAmazonブラックフライデー本セールで一時的にまた動く可能性あり
  - シートの現在値はこちらから読めなかった（シートのCSVにアクセスできない環境）ので、すでに同じ値なら更新不要
- **サイト的な注意**: フォールバック用の内蔵データ（`index.html` の BPARTS）は Ryzen 7 9800X3D 89,800円、Core Ultra 7 265KF 48,880円（店頭は 41,980円）と古い。「コスパ最強CPU」系のランキングが今の相場とずれる
- **サイト的な価値**: 「245K 3万円」「Ryzen 値上がり」「Intel と AMD どっちが安い」系の話題に乗れる。今は Intel 側のコスパが上がっているので、ランキングの価格が新しいほど検索で来た人に刺さる

### 2. 参考: GeForce RTX 50 の卸価格は下落継続、ただし供給減のうわさ（背景情報）
- 11/23 と 11/16 の卸価格比較で RTX 5070 が約300元（約6,900円）、5060 Ti 8GB が約150元、5060 Ti 16GB が約100元、5060 が約50元下がった（中国のサプライチェーン筋、ニッチなPCゲーマー経由）
- 一方、NVIDIA がボードパートナーに「中国向けゲーミングGPUの供給が 2026年Q4（11月〜翌1月）に前期比20〜30%減る」と伝えたとのリーク（中国フォーラム 博板堂、NVIDIA未確認）。国内価格がこの先また上がる要因になりうる
- **出典**:
  - ニッチなPCゲーマー (2026/11/23) https://www.nichepcgamer.com/archives/post-134236.html
  - ニッチなPCゲーマー (2026/11/26) https://www.nichepcgamer.com/archives/post-134271.html
- **スプレッドシート**: 変更提案なし（卸価格・うわさ段階のため）

### その他（スプレッドシート対象外）
- 11/27〜28 に新しいデスクトップCPU・グラボの国内発売記事はなし（AKIBA PC Hotline! トップは 11/27 12:30 更新が最新、価格.com 新製品ニュースのグラボは 11/25 の ASRock Intel Arc Pro B65 Creator 32GB〈ワークステーション向け、11/27発売〉が最新） https://akiba-pc.watch.impress.co.jp/ ／ https://news.kakaku.com/prdnews/cd=pc/ctcd=0550/id=160556/
- PC Watch の 11/28 のお買い得品は Mac mini などで、CPU・グラボ単体のセールはなし https://pc.watch.impress.co.jp/docs/news/todays_sales/2160187.html
- 4Gamer: NVIDIA RTX Spark（N1X）搭載ノート ProArt P16 のゲーム性能検証（11/27、ノート向けSoCなのでシート対象外） https://www.4gamer.net/games/050/G105051/20261126054/
- Intel Nova Lake-S（28コア）の PassMark リークは 10/26 の話で今回の範囲外 https://www.techpowerup.com/354143/28-core-intel-nova-lake-s-cpu-shows-promising-performance-boost-in-leaked-benchmark

---

## 2026-11-27（金）

### 1. Ryzen 5 5500F が国内発売（新製品）★
- **何があった**: Socket AM4 の新CPU「Ryzen 5 5500F」（100-100001905BOX）が11月27日11時から国内販売開始。店頭価格は **16,980円**。6コア12スレッド、ベース3.0GHz／最大4.4GHz、TDP 65W、Wraith Stealthクーラー付属。内蔵GPUなし（ディスクリートGPU必須）。既存の Ryzen 5 5500 に比べてベースクロックは下がった（3.6→3.0GHz）が、ブーストは上がり（4.2→4.4GHz）、PCIe Gen4 に対応
- **ベンチ**: PassMark CPU Mark **20,398**（シングル 3,249、サンプル数79、2026/11/27時点）。Ryzen 5 5500（19,246）より約6%高い
- **出典**:
  - AKIBA PC Hotline!「AM4環境の新CPU『Ryzen 5 5500F』が発売、価格は16,980円」(2026/11/27) https://akiba-pc.watch.impress.co.jp/docs/news/news/2159563.html
  - AMD公式 製品ページ（仕様） https://www.amd.com/ja/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5500f.html
  - PassMark 5500F vs 5500 https://www.cpubenchmark.net/compare/7509vs4807/AMD-Ryzen-5-5500F-6--vs-AMD-Ryzen-5-5500
  - 参考: エルミタージュ秋葉原 (2026/11/27) https://www.gdm.or.jp/crew/2026/1127/662240 （取得できず未確認）
- **スプレッドシート（CPUシート）に追加提案**:
  ```csv
  CPU名,PassMarkスコア,コア数,スレッド数,TDP,クロック,キャッシュ,価格(円),コスパ指数
  Ryzen 5 5500F,20398,6,12,65W,3.0/4.4GHz,19MB (L2 3MB + L3 16MB),16980,
  ```
  - `ソケット` 列がある場合は `AM4`
  - `コスパ指数` は既存行と同じ計算式で埋めてください（式がリポジトリ内にないので空欄にしています）
  - `クロック` `キャッシュ` の書式は既存行に合わせて調整してください
- **サイト的な価値**: 「AM4 アップグレード」「1万円台 CPU」系の検索需要に合う。PC構成ビルダーは今 LGA1700/AM5 前提のパーツしかないので、AM4 の安価構成を入れるならマザーボード側（B550等）の追加も必要

### 2. Amazonブラックフライデー先行セールでグラボが1万円以上安く（一時的な値下がり）
11/30〜12/7 の本セールの前の先行セール。価格は期間限定なので、**スプレッドシートの価格列は更新しない**のをおすすめ（セール終了で戻る可能性が高い）。
- **GeForce RTX 5060**（MSI 8G VENTUS 2X OC V1）: **79,800円**（11/26比 10,088円引き、約11%減）。ただし国内最安は11/3時点ですでに79,800円（gaming-st調べ）で、相場より下がったわけではない
- **Radeon RX 9060 XT 16GB**（ASRock Challenger、ドスパラ公式ストア）: **81,800円**（直近より18,000円安い、約18%減）。gaming-st が集計した11/2の国内最安 93,737円 と比べても約13%安く、今回いちばん大きい動き
- **Radeon RX 9070 GRE 12GB**（ASUS PRIME OVER EDITION）: **90,719円**（直近より10,081円引き、約10%減）
- **出典**:
  - PC Watch「本日みつけたお買い得品」(2026/11/27) https://pc.watch.impress.co.jp/docs/news/todays_sales/2159814.html
  - ゲーミングスタイル GPU価格レポート（11/2時点の国内最安、11/3更新） https://gaming-st.com/news/gpu-price-report-2026-04/
- **スプレッドシート**: 変更提案なし（一時的なセール価格のため）

### 3. 参考: RTX 50シリーズの国内価格は高止まり（背景情報、48時間より前）
- メモリ高騰の影響で、10月上旬→11月上旬に RTX 5080 が約26%、RTX 5060 Ti 8GB が約30% 上がった（gaming-st、国内通販最安の集計）。ドスパラ最安では RTX 5070 Ti 234,780円、RTX 5080 329,800円、RTX 5090 1,098,000円（AUTOMATON、11/9）
- 11/20 のアキバでは ROG Astral RTX 5090 が150万円超え（AKIBA PC Hotline!）
- **サイト的な注意**: フォールバック用の内蔵データ（`index.html` の BPARTS）の GPU 価格は RTX 4090 239,800円など旧世代・旧価格のまま。スプレッドシート側の GPU 価格も今の相場とずれている可能性があるので、一度見直すと良さそう
- **出典**:
  - ゲーミングスタイル (2026/11/4公開・11/7更新) https://gaming-st.com/news/rtx50-november-price-hike-colorful-galax-japan/
  - AUTOMATON (2026/11/9) https://automaton-media.com/articles/newsjp/20261109-478291/
  - AKIBA PC Hotline!「アキバお買い得価格情報（11月19日～20日調査）」 https://akiba-pc.watch.impress.co.jp/docs/sale/2158015.html

### その他（スプレッドシート対象外）
- ASUS「TUF Gaming Radeon RX 9070 XT Onimusha Way of the Sword Edition」が11/27発売、店頭価格249,800円（ゲームクーポン付きのコラボモデル。GPU自体は既存の RX 9070 XT なので行の追加は不要） https://akiba-pc.watch.impress.co.jp/docs/news/news/2159623.html
- PC Watch の 11/25〜26 の記事には、デスクトップCPU/GPUの新製品・価格・ベンチの話題はなし https://pc.watch.impress.co.jp/backno/top/index.html
