(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const gc={left:"Move left",right:"Move right","rotate-ccw":"Rotate left","rotate-cw":"Rotate right","soft-drop":"Soft drop",hold:"HOLD","{0}/100 ・ {1} SP":"{0}/100 / {1} SP","{0}・{1}":"{0} / {1}","ブロック・ブレイカーコースター":"Block Breaker Coaster","WebGL 2を開始できませんでした。ブラウザを更新し、ハードウェアアクセラレーションを有効にして再読み込みしてください。":"WebGL 2 could not start. Update your browser, enable hardware acceleration, then reload.",ゲームを開始できません:"Unable to start","パズル × シューティング":"Puzzle Shooter",全5コース:"5 Courses","隙間を狙え。道をひらけ。":"Fill the gaps. Clear your way.","ブロック・":"Block",ブレイカー:"Breaker",コースター:"Coaster","7種類の弾を撃ち込んで、一列をつなげ。":"Fire seven shot types. Complete the rows.","加速するコースを、どこまで進めるか。":"How far can you ride as the pace picks up?","マウス左右 / ← →":"Mouse left/right / ← →"," 移動":" Move",マウス前:"Mouse forward"," 見下ろし・後ろで戻す":" Overhead view; back to return","↑ ↓ / ホイール":"↑ ↓ / Wheel"," 弾を選ぶ":" Select shot","左クリック / Space":"Left-click / Space"," 発射・長押しで連射":" Fire; hold to keep firing","右クリック / Z":"Right-click / Z"," 左回転":" Rotate left","右ダブルクリック / X":"Right double-click / X"," 右回転":" Rotate right",コースを選ぶ:"Choose a Course",チュートリアル:"Tutorial","音量・演出設定":"Sound & Effects","音を有効化できませんでした。無音のままでも進めます。":"Audio could not start. You can still play without sound.",音を再試行:"Retry Audio","音声: 有効":"Audio: On","開始操作で音声を有効化します。":"Audio starts when you begin.","{0}を使う":"Enable {0}",オン:"On",オフ:"Off",自分に合う走り心地へ:"Make the ride your own",サウンド:"Sound",コントローラー:"Controller",画面の演出:"Visual Effects","変更は自動で保存されます。":"Changes save automatically.","閉じる ×":"Close ×",効果音:"Sound Effects",合図音:"Cues",プレイ中の音楽:"Music during play","発射・消去・衝突・回転の音":"Shots, row clears, hits and rotation",切り替わりを知らせる音:"Sounds that signal transitions","{0}の音量":"{0} volume",画面振動:"Screen Shake",衝撃を振動で伝える:"Shake the screen on impact",点滅:"Flashes",アクションを光で強調する:"Highlight the action with flashes",カメラ揺れ:"Camera Motion",動きに合わせて視点を揺らす:"Let the camera sway with the ride",光のにじみ:"Bloom","光る部分をにじませる。動きが重いときはオフ":"Soften bright lights. Turn off for better performance",コントローラー振動:"Controller Vibration","発射・行消去・被弾を振動で伝える（対応するブラウザのみ）":"Feel shots, row clears and hits (supported browsers only)",タイトルへ戻る:"Back to Title",蒼光の玄関口:"Azure Gateway",コース選択:"Course Select","コース「{0}」を走ります。クリアすると次のコースが開きます。":"Ride through {0}. Clear it to unlock the next course.",読み込み中:"Loading","コースを準備しています…":"Preparing the course...",読み込みエラー:"Loading Error","シーンを読み込めませんでした。再試行するかタイトルへ戻ってください。":"The scene could not load. Try again or return to the title.",再試行:"Try Again","音を有効化できませんでした。無音のまま進めます。画面をクリックするか、いずれかのキーを押すと音が出ます。":"Audio could not start. You can play without sound. Click or press a key to try enabling audio.","保存容量が不足しています。設定JSONを書き出して保管してください。":"Storage is full. Export your settings as JSON to keep a copy.","設定を保存できませんでした。設定JSONを書き出して保管してください。":"Your settings could not be saved. Export them as JSON to keep a copy.",設定JSONを書き出す:"Export Settings JSON",起動確認ステージ:"Startup Check","空のPLAYシーンを実行中です。":"The empty PLAY scene is running.",一時停止:"Pause","再開すると3秒のカウントダウンが始まります。":"Resume after a three-second countdown.","3秒後に再開":"Resume in 3 Seconds",コース:"Course",スコア:"Score",シールド:"Shield",速度:"Speed",コースプレビュー:"Course Preview",この透明チューブを駆け抜けよう:"Race through the transparent tube.",プレビューをスキップ:"Skip Preview",Spaceキーでもスキップ:"Or press Space to skip",ループ接近:"Loop Ahead",飛ばす:"Skip",Spaceキーでも飛ばせます:"Or press Space to skip",選択中の弾:"Selected Shot","Z / X・右クリックの回転対象":"Rotate with Z / X or right-click",白い半透明マーカー:"Translucent Marker",着弾予定位置:"Landing Preview",進行:"Progress","Ctrl スロー / Shift レーザー":"Ctrl SLOW / Shift LASER","ゲージ / ボススキル":"Meter / Boss Skills",マウス操作:"Mouse Controls",左右に動かして移動:"Move sideways to steer","前へ動かして見下ろし・後ろで戻す":"Forward for overhead view; back to return",左ボタン長押しで連射:"Hold left-click to keep firing",右クリックで左回転:"Right-click to rotate left",右ダブルクリックで右回転:"Right double-click to rotate right",次の弾:"Next Shot","↑ ↓ / ホイールで選択":"↑ ↓ / Wheel to select","↑ 弾":"↑ Shot","↓ 弾":"↓ Shot",発射:"Fire","Z 左回転":"Z Rotate L","X 右回転":"X Rotate R","Ctrl スロー":"Ctrl SLOW","Shift レーザー":"Shift LASER","7種類の弾・上下キーまたはマウスホイールで選択":"Seven shot types: select with Up/Down or the mouse wheel",ゲーム操作:"Game Controls",左へ:"Move left",右へ:"Move right",前の弾を選択:"Select previous shot",次の弾を選択:"Select next shot",ボス戦:"Boss Battle",ボス戦へ:"Boss Ahead","無敵 {0}秒":"Invulnerable: {0}s","{0}秒":"{0}s","{0} /秒":"{0} /s",なし:"None","固定まで {0}秒":"Locks in {0}s",残り時間:"Time Left","↓ 落下":"↓ Drop",ソフトドロップ:"Soft drop",スロー:"SLOW",レーザー:"LASER","操作ガイド {0}/6　{1}":"Guide {0}/6: {1}","マウスを左右に動かすか、← / →で自機を移動する":"Move the mouse sideways or use ← / → to steer.","左スティックか十字キーの ← → で自機を移動する":"Use the left stick or D-pad ← → to steer.","↑ / ↓ またはマウスホイールで7種類の弾を選ぶ。弾数は無制限":"Select from seven shot types with ↑ / ↓ or the wheel. Ammo is unlimited.","十字キーか左スティックの ↑ ↓ で7種類の弾を選ぶ。弾数は無制限":"Select from seven shot types with D-pad or left stick ↑ ↓. Ammo is unlimited.","右クリックで左回転、右ダブルクリックで右回転。Z / Xも使えます":"Right-click to rotate left; right double-click to rotate right. Or use Z / X.","LB で左回転、RB で右回転":"LB rotates left; RB rotates right.","左クリックかSpaceで発射。長押しで連射できる":"Left-click or Space to fire. Hold to keep firing.","A で発射。長押しで連射できる":"A to fire. Hold to keep firing.","横1列を埋めると即消去。未完成の弾は接触後1秒だけ回転できる":"Fill a row to clear it instantly. Rotate an unsettled shot for one second after contact.","ゴール後は対戦パズル。Spaceで落下、CでHOLD":"Face a puzzle battle after the finish. Space to drop, C to HOLD.","ゴール後は対戦パズル。A で落下、LT で HOLD":"Face a puzzle battle after the finish. A to drop, LT to HOLD.","LB / RB の回転対象":"Rotate with LB / RB","X スロー / Y レーザー":"X SLOW / Y LASER",パッド操作:"Gamepad Controls","右スティックを前へ倒して見下ろし・手前で戻す":"Right stick forward for overhead view; back to return","A 長押しで連射":"Hold A to keep firing","LB で左回転":"LB to rotate left","RB で右回転":"RB to rotate right","十字キー ↑ ↓ で選択":"D-pad ↑ ↓ to select","左クリック / Space 長押しで連射":"Hold left-click / Space to fire","A でもスキップ":"Or press A to skip","A でも飛ばせます":"Or press A to skip","クリック / Space でもスキップ":"Or click / press Space to skip","LB 左回転":"LB Rotate L","RB 右回転":"RB Rotate R","X スロー":"X SLOW","Y レーザー":"Y LASER","Space 落下":"Space Drop","A 落下":"A Drop","左スティック / 十字 ← →":"Left stick / D-pad ← →",右スティック:"Right stick"," 見下ろし":" Overhead view","十字 ↑ ↓":"D-pad ↑ ↓"," 左回転 / 右回転":" Rotate left / right"," 一時停止":" Pause","↑ ↓ / ホイールで弾を選び、半透明マーカーへ狙って発射":"Select a shot with ↑ ↓ / the wheel. Aim using the translucent marker.","十字キーの ↑ ↓ で弾を選び、半透明マーカーへ狙って発射":"Select a shot with D-pad ↑ ↓. Aim using the translucent marker.","発射・Z / Xで最後に撃った弾を回転":"Shot fired. Z / X rotates the latest shot.","発射・LB / RB で最後に撃った弾を回転":"Shot fired. LB / RB rotates the latest shot.","BOSS戦: Spaceでハードドロップ、↓でソフトドロップ":"Boss battle: Space to hard drop, ↓ to soft drop.","BOSS戦: A でハードドロップ、↓ でソフトドロップ":"Boss battle: A to hard drop, ↓ to soft drop.","着弾して停止中。右クリックかZで横向きにすると一列が揃います。":"Paused on contact. Right-click or Z to turn the shot sideways and complete the row.","着弾して停止中。LB で横向きにすると一列が揃います。":"Paused on contact. LB turns the shot sideways to complete the row.","終点のボス戦は対戦パズル。Spaceで落下、CでHOLDします。":"A puzzle battle awaits at the finish. Space to drop, C to HOLD.","終点のボス戦は対戦パズル。A で落下、LT で HOLD します。":"A puzzle battle awaits at the finish. A to drop, LT to HOLD.","View ボタンでこのカードのボタンを選べます。B で練習へ戻ります。":"Press View to select this card's buttons. B returns to practice.","左スティックか十字キーの ← → で自機を1列動かしましょう。":"Use the left stick or D-pad ← → to move one column.","十字キーの ↓ を1回押して、四角いO型を選びましょう。":"Press D-pad ↓ once to select the square O shot.","十字キーの ↑ ↓ で7種類を切り替えます。どの弾も無制限に使えます。":"D-pad ↑ ↓ switches between seven shot types. Ammo is unlimited.","LB で左回転、RB で右回転しましょう。":"Press LB to rotate left or RB to rotate right.","白い半透明マーカーが着弾予定位置です。":"The translucent white marker shows where your shot will land.","自機を1列左へ。マーカーを隙間に合わせ、A で発射しましょう。":"Move one column left. Line up the marker with the gap, then press A to fire.","A で発射。着弾したら LB で横向きにしましょう。":"Press A to fire. On contact, press LB to turn the shot sideways.","A を長押しして3発以上撃ち、上端に弾が残るのを見ましょう。":"Hold A to fire at least three shots. Watch them stay at the top edge.",チュートリアル完了:"Tutorial Complete","準備できました！":"Ready to Ride!","次は、流れるコースへ。覚えた操作で道をひらきましょう。":"Take your new skills onto the moving course and clear your way forward.","ブロックに触れるとシールドが1つ減ります。被弾後は2秒間無敵です。":"Hitting a block costs one shield. You are invulnerable for two seconds after a hit.","コースは徐々に加速します。シールドが0になるとゲームオーバーです。":"The ride gets faster as you go. Lose all your shields and the run ends.","練習 {0} / {1}":"Practice {0} / {1}",シールドは減りません:"No shield damage","できました！ 次の練習へ進みましょう。":"Well done! Move on to the next lesson.",練習を完了:"Finish Practice","次へ →":"Next →",やり直す:"Restart",終了:"Exit",エンディング:"Ending",スキップ:"Skip",全コース制覇:"All Courses Cleared","5つのコースをすべて走り抜けました。":"You made it through all five courses.",タイトルへ:"Back to Title",自機を動かす:"Move Your Vehicle","マウスを左右に動かすか、← / →で自機を1列動かしましょう。":"Move the mouse sideways or press ← / → to move one column.","自機は横1マス・縦2マス。画面下のボタンでも操作できます。":"Your vehicle is one column wide and two rows long. You can also use the buttons below.",弾を選ぶ:"Choose a Shot","↓ またはホイールを下へ1回動かして、四角いO型を選びましょう。":"Press ↓ or scroll down once to select the square O shot.","↑ ↓ / ホイールで7種類を切り替えます。どの弾も無制限に使えます。":"↑ ↓ / the wheel switches between seven shot types. Ammo is unlimited.",向きを変える:"Rotate Your Shot","右クリックで左回転、右ダブルクリックで右回転。Z / Xも使えます。":"Right-click to rotate left; right double-click to rotate right. Or use Z / X.","右クリックは0.3秒後に確定。白い半透明マーカーが着弾予定位置です。":"A single right-click registers after 0.3 seconds. The translucent marker previews the landing.",狙って1列を消す:"Aim and Clear a Row","自機を1列左へ。マーカーを隙間に合わせ、左クリックかSpaceで発射しましょう。":"Move one column left. Aim the marker at the gap, then left-click or press Space to fire.","第4列から横向きのI型を撃ちます。一列が揃った瞬間に消え、空間が残ります。":"Fire a horizontal I shot from column 4. A complete row clears instantly, leaving open space.",着弾してから回す:"Rotate After Contact","左クリックかSpaceで発射。着弾したら右クリックかZで横向きにしましょう。":"Left-click or press Space to fire. On contact, right-click or press Z to turn it sideways.","この練習では着弾時に停止します。実戦の回転猶予は1秒。次弾でも固定できます。":"This lesson pauses on contact. In a real run you have one second to rotate, or fire again to lock the shot.",連射と上端を確かめる:"Keep Firing","左ボタンかSpaceを長押しして3発以上撃ち、上端に弾が残るのを見ましょう。":"Hold left-click or Space to fire at least three shots. Watch them stay at the top edge.","連打でもOK。上端の弾は留まり、後から来るブロックに触れると一緒に流れます。":"Repeated presses work too. Shots wait at the top, then move with incoming blocks on contact.","{0}分{1}秒":"{0}m {1}s",道中スコア:"Course Score",ボス戦スコア:"Boss Score",合計:"Total",被弾:"Hits Taken","{0}回":"{0}",ボス戦タイム:"Boss Time",ランク:"Rank",自己ベスト:"Personal Best","{0} 撃破":"{0} Defeated",次のコースへ:"Next Course",あと少し:"So Close!",今回のスコア:"Run Score",もう一度:"Try Again",コース選択へ:"Course Select",音楽:"Music",使用技術:"Technology",制作:"Created by",最終コースのスコア:"Final Course Score","第{0}列へ移動":"Moved to column {0}","{0}型を選択・弾数は無制限":"{0} shot selected. Unlimited ammo.","弾を回転・白い半透明マーカーが着弾予定位置":"Shot rotated. The translucent marker previews its landing.",この向きには回転できません:"Cannot rotate in this direction.",ハードドロップ:"Hard drop","ボス操作: {0}":"Boss move: {0}","{0}行消去！{1}":"Rows cleared: {0}!{1}"," {0}連続":" Streak: {0}","{0}行消去！ 累計{1}行":"Rows cleared: {0}! Total: {1}","接触・シールド残り{0} / {1}秒間無敵":"Hit! Shield: {0} / Invulnerable for {1}s","接触後1秒だけ回転可能・次弾を撃つと固定":"One second to rotate after contact. Fire again to lock.",練習:"Practice",発射済みの弾:"Latest Shot","第{0}列・消去{1}行":"Column {0} / Rows cleared: {1}","{0} / 予告{1}行":"{0} / Incoming rows: {1}","できました！「次へ」で進みましょう":"Well done! Select Next to continue.","明るいボタンで練習。「やり直す」で最初から試せます":"Use the highlighted controls. Select Restart to try again.","{0}を持っていません":"No {0} available.","SLOW: 群の速度を5秒間50%に低下":"SLOW: Blocks move at half speed for 5 seconds.",この列にはレーザーの対象がありません:"No laser target in this column.","レーザー: 第{0}列を除去":"LASER: Cleared column {0}","× スキルポイントが足りません":"Not enough skill points.","SLOW: ボスAI操作間隔を5秒間延長":"SLOW: Boss moves more slowly for 5 seconds.","LASER: 自盤面の第{0}列を除去":"LASER: Cleared column {0} on your board",紅砂の回廊:"Crimson Sands",氷晶の漂流域:"Crystal Drift",雷雲の狭間:"Thundercloud Passage",白夜の中枢:"Midnight Sun Citadel",ネオン都市の光回廊:"Neon City",砂海に眠る環状遺跡:"Desert Ruins",オーロラの氷晶峡谷:"Ice-Crystal Canyon",雷雲を渡る浮遊諸島:"Floating Islands in Thunderclouds",白夜の空中都市:"Aerial City Under the Midnight Sun","起動用DOMが見つかりません。":"Startup elements were not found.","描画が追いつかなかったため停止しました。":"Paused because rendering fell behind. ","画面からフォーカスが外れたため停止しました。":"Paused because the game lost focus. ","別のタブへ切り替わったため停止しました。":"Paused because you switched tabs. ","コントローラーが切断されました。":"Controller disconnected. ",再開:"Resume",あなた:"YOU",'左右に動かして移動<br><span class="ride-look-help">前へ動かして見下ろし・後ろで戻す<br></span>左ボタン長押しで連射<br>右クリックで左回転<br>右ダブルクリックで右回転':'Move sideways to steer<br><span class="ride-look-help">Forward for overhead view; back to return<br></span>Hold left-click to keep firing<br>Right-click to rotate left<br>Right double-click to rotate right','左スティックで移動<br><span class="ride-look-help">右スティックを前へ倒して見下ろし・手前で戻す<br></span>A 長押しで連射<br>LB で左回転<br>RB で右回転':'Steer with the left stick<br><span class="ride-look-help">Right stick forward for overhead view; back to return<br></span>Hold A to keep firing<br>LB to rotate left<br>RB to rotate right',"<span><b>マウス左右 / ← →</b> 移動</span><span><b>マウス前</b> 見下ろし・後ろで戻す</span><span><b>↑ ↓ / ホイール</b> 弾を選ぶ</span><span><b>左クリック / Space</b> 発射・長押しで連射</span><span><b>右クリック / Z</b> 左回転</span><span><b>右ダブルクリック / X</b> 右回転</span>":"<span><b>Mouse left/right / ← →</b> Move</span><span><b>Mouse forward</b> Overhead view; back to return</span><span><b>↑ ↓ / Wheel</b> Select shot</span><span><b>Left-click / Space</b> Fire; hold to keep firing</span><span><b>Right-click / Z</b> Rotate left</span><span><b>Right double-click / X</b> Rotate right</span>","<span><b>左スティック / 十字 ← →</b> 移動</span><span><b>右スティック</b> 見下ろし</span><span><b>十字 ↑ ↓</b> 弾を選ぶ</span><span><b>A</b> 発射・長押しで連射</span><span><b>LB / RB</b> 左回転 / 右回転</span><span><b>Start</b> 一時停止</span>":"<span><b>Left stick / D-pad ← →</b> Move</span><span><b>Right stick</b> Overhead view</span><span><b>D-pad ↑ ↓</b> Select shot</span><span><b>A</b> Fire; hold to keep firing</span><span><b>LB / RB</b> Rotate left / right</span><span><b>Start</b> Pause</span>"},mo="/games/block-shooter/";let wl="ja";function Nd(i){return i===mo+"en/"||i===mo+"en/index.html"?"en":"ja"}function Ud(i){wl=i}function Kr(){return wl}function Fd(i,e,t){return mo+(i==="en"?"en/":"")+e+t}function Od(i){return`asura_lang=${i}; Max-Age=31536000; Path=/; SameSite=Lax; Secure`}function mu(){const i=wl==="ja"?"en":"ja",e=document.createElement("button");return e.type="button",e.className="language-switch",e.lang=i,e.textContent=i==="en"?"English":"日本語",e.addEventListener("click",()=>{document.cookie=Od(i),location.assign(Fd(i,location.search,location.hash))}),e}function D(i,...e){if(typeof i=="string")return Kr()==="en"?gc[i]??i:i;const t=i.reduce((s,r,a)=>s+(a?`{${a-1}}`:"")+r,"");return(Kr()==="en"?gc[t]??t:t).replace(/\{(\d+)\}/g,(s,r)=>String(e[Number(r)]))}class Bd extends Error{constructor(e){super(`Stale asset completion ignored: ${e}`),this.name="StaleAssetError"}}class kd{constructor(e,t=()=>{}){this.manifest=e,this.disposeValue=t}manifest;disposeValue;#e=new Map;async acquire(e,t,n){let s=this.#e.get(e);if(!s){const o=this.manifest[e];if(!o)throw new Error(`Unknown asset: ${e}`);const l={promise:Promise.resolve().then(o),loaded:!1,references:0};l.promise.then(c=>{l.value=c,l.loaded=!0},()=>{this.#e.get(e)===l&&this.#e.delete(e)}),this.#e.set(e,l),s=l}s.references+=1;let r;try{r=await s.promise}catch(o){throw this.#t(e,s),o}if(!n(t))throw this.#t(e,s),new Bd(e);let a=!1;return{value:r,release:()=>{a||(a=!0,this.#t(e,s))}}}references(e){return this.#e.get(e)?.references??0}#t(e,t){t.references=Math.max(0,t.references-1),t.references===0&&t.loaded&&(this.disposeValue(t.value),this.#e.get(e)===t&&this.#e.delete(e))}}const zd={"fanfare-clear":[[392,0,.13],[523.25,.14,.13],[659.25,.28,.13],[783.99,.42,1.4],[659.25,.42,1.4],[523.25,.42,1.4]],"fanfare-grand":[[392,0,.16],[392,.18,.16],[392,.36,.16],[523.25,.54,.5],[466.16,1.1,.5],[587.33,1.66,.5],[523.25,2.2,1.8],[659.25,2.2,1.8],[783.99,2.2,1.8],[1046.5,2.2,1.8]]},Ma=i=>Math.min(1,Math.max(0,Number.isFinite(i)?i:0)),Vd=500;function Hd(i){return{bgm:Ma(i.bgm),se:Ma(i.se),cue:Ma(i.cue)}}class Gd extends EventTarget{constructor(e=()=>new AudioContext,t=()=>{const s=document.createElement("audio");return s.hidden=!0,s.dataset.bgm="",document.body.append(s),s},n=Vd){super(),this.createContext=e,this.createMusic=t,this.unlockTimeoutMs=n}createContext;createMusic;unlockTimeoutMs;state="locked";#e=null;#t=null;#n={bgm:.6,se:.7,cue:.8};#i=!1;#s=null;#a=null;#l=null;#c=!0;#h=!1;#d=!1;#f=0;#M=()=>{this.#h&&this.#g("failed")};#_=()=>{this.#c||(this.#h=!1)};#u=()=>this.#T();async unlock(){try{if(this.#e||(this.#e=this.createContext(),this.#e.addEventListener("statechange",this.#u),this.#i=!0),this.#e.state!=="running"&&await this.#S(this.#e,this.unlockTimeoutMs),this.#e.state!=="running")throw this.#d=!0,new Error("AudioContext did not enter running state");return this.#d=!1,this.#p(),this.#g("ready"),this.#y(),this.#b(),!0}catch{return this.#g("failed"),!1}}async retry(){return this.unlock()}setVolumes(e){return this.#n=Hd(e),this.#t&&(this.#t.bgm.gain.value=this.#n.bgm,this.#t.se.gain.value=this.#n.se,this.#t.cue.gain.value=this.#n.cue),this.#n}get needsGesture(){return this.state==="failed"&&this.#d}get volumes(){return{...this.#n}}playMusic(e,t={}){this.#c=t.loop??!0,this.#s&&(this.#s.loop=this.#c),!(this.#l===e&&this.#h)&&(this.#l!==e&&(this.stopMusic(),this.#l=e),this.resumeMusic())}pauseMusic(){this.#h=!1,this.#f+=1,this.#s?.pause()}resumeMusic(){this.#h=this.#l!==null,this.#b()}stopMusic(){this.pauseMusic(),this.#l=null,this.#s?.getAttribute("src")&&(this.#s.removeAttribute("src"),this.#s.load())}#b(){if(!this.#h||!this.#l||this.state!=="ready"||!this.#e||!this.#t)return;const e=++this.#f;try{this.#s||(this.#s=this.createMusic(),this.#s.preload="none",this.#s.addEventListener("error",this.#M),this.#s.addEventListener("ended",this.#_),this.#a=this.#e.createMediaElementSource(this.#s),this.#a.connect(this.#t.bgm)),this.#s.loop=this.#c,this.#s.getAttribute("src")!==this.#l?this.#s.src=this.#l:this.#s.error&&this.#s.load(),this.#s.play().catch(()=>{e===this.#f&&this.#h&&this.#g("failed")})}catch{e===this.#f&&this.#g("failed")}}playTone(e,t,n=.08,s=0,r){if(!this.#e||!this.#t||this.state!=="ready")return;const a=this.#e.createOscillator(),o=this.#e.createGain(),l=this.#e.currentTime+Math.max(0,s),c=l+Math.max(.02,n);a.type=r?.wave??(e==="bgm"?"triangle":e==="cue"?"sine":"square"),a.frequency.setValueAtTime(Math.max(40,t),l),r&&a.frequency.exponentialRampToValueAtTime(r.end,c),o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(r?.level??.16,l+.01),o.gain.exponentialRampToValueAtTime(1e-4,c),a.connect(o),o.connect(this.#t[e]),a.start(l),a.stop(c+.01),a.onended=()=>{a.disconnect(),o.disconnect()}}playCue(e){if(e==="fanfare-clear"||e==="fanfare-grand"){for(const[a,o,l]of zd[e])this.#w(a,o,l);return}if(e==="fire"){this.playTone("se",880,.12,0,{wave:"sawtooth",end:160,level:.11}),this.playTone("se",150,.08,0,{wave:"sine",end:60,level:.18});return}if(e==="clear"){for(const[a,o]of[660,880,1320,1760].entries())this.playTone("se",o,.22,a*.045,{wave:"sine",end:o*1.015,level:.14});return}if(e==="damage"){this.playTone("se",120,.32,0,{wave:"sawtooth",end:40,level:.2}),this.playTone("se",73,.25,.035,{wave:"square",end:43,level:.09});return}if(e==="rotate"){this.playTone("se",420,.055,0,{wave:"triangle",end:900,level:.16}),this.playTone("se",1100,.045,.03,{wave:"sine",end:740,level:.1});return}if(e==="flinch"){this.playTone("se",180,.18,0,{wave:"square",end:90,level:.14}),this.playTone("se",620,.12,.02,{wave:"triangle",end:380,level:.08});return}if(e==="go"){this.playTone("cue",660,.12,0,{wave:"triangle",end:700,level:.16}),this.playTone("cue",990,.32,.1,{wave:"triangle",end:1320,level:.18});return}if(e==="loop"){this.playTone("cue",330,.5,0,{wave:"sine",end:990,level:.14}),this.playTone("cue",495,.5,.06,{wave:"sine",end:1485,level:.08});return}const t={move:["se",260,.035],item:["cue",740,.12],phase:["cue",220,.32]},[n,s,r]=t[e];this.playTone(n,s,r),e==="phase"&&this.playTone("cue",440,.28,.16)}get clock(){if(!this.#e)return{currentTime:0,outputTimestamp:null};const e=typeof this.#e.getOutputTimestamp=="function"?this.#e.getOutputTimestamp():null,t=e?.contextTime,n=e?.performanceTime;return{currentTime:this.#e.currentTime,outputTimestamp:typeof t=="number"&&Number.isFinite(t)&&typeof n=="number"&&Number.isFinite(n)?{contextTime:t,performanceTime:n}:null}}handleVisibility(e){!this.#e||this.state==="failed"||(e&&this.#e.state!=="closed"?this.#g("suspended"):e||(this.#T(),this.state==="ready"&&this.#b()))}async dispose(){this.stopMusic(),this.#s?.removeEventListener("error",this.#M),this.#s?.removeEventListener("ended",this.#_),this.#s?.remove(),this.#a?.disconnect(),this.#s=null,this.#a=null,this.#e&&this.#i&&(this.#e.removeEventListener("statechange",this.#u),this.#i=!1),this.#e&&this.#e.state!=="closed"&&await this.#e.close(),this.#e=null,this.#t=null,this.#g("locked")}#p(){if(!this.#e||this.#t)return;const e=this.#e.createGain(),t=this.#e.createGain(),n=this.#e.createGain();for(const s of[e,t,n])s.connect(this.#e.destination);this.#t={bgm:e,se:t,cue:n},this.setVolumes(this.#n)}#S(e,t){return new Promise(n=>{const s=setTimeout(n,t),r=()=>{clearTimeout(s),n()};e.resume().then(r,r)})}#w(e,t,n){if(!this.#e||!this.#t||this.state!=="ready")return;const s=this.#e,r=s.currentTime+Math.max(0,t),a=r+n,o=s.createOscillator(),l=s.createBiquadFilter(),c=s.createGain();o.type="sawtooth",o.frequency.setValueAtTime(e,r),l.type="lowpass",l.frequency.setValueAtTime(e*4,r),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(.07,r+.03),c.gain.setValueAtTime(.07,Math.max(r+.03,a-.12)),c.gain.exponentialRampToValueAtTime(1e-4,a),o.connect(l),l.connect(c),c.connect(this.#t.se),o.start(r),o.stop(a+.01),o.onended=()=>{o.disconnect(),l.disconnect(),c.disconnect()}}#y(){if(!this.#e||!this.#t)return;const e=this.#e.createOscillator();e.frequency.value=660,e.connect(this.#t.cue),e.start(),e.stop(this.#e.currentTime+.06)}#g(e){this.state!==e&&(e!=="ready"&&(this.#f+=1,this.#s?.pause()),this.state=e,this.dispatchEvent(new Event("statechange")))}#T(){if(!this.#e)return;if(this.state==="failed"){if(!this.#d||this.#e.state!=="running")return;this.#d=!1,this.#p(),this.#g("ready"),this.#b();return}const e=this.#e.state;e==="running"?this.#g("ready"):e==="suspended"||e==="interrupted"?this.#g("suspended"):e==="closed"&&this.#g("locked")}}const _c=["pointerdown","pointerup","keydown"];class Wd{constructor(e,t=window){this.audio=e,this.target=t;for(const n of _c)t.addEventListener(n,this.#e)}audio;target;#e=()=>{this.audio.needsGesture&&this.audio.retry()};dispose(){for(const e of _c)this.target.removeEventListener(e,this.#e)}}const Xd=i=>i.slice(i.lastIndexOf("/")+1);function qd(i){const e=[];let t=null,n=null;for(const[s,r]of Object.entries(i).sort(([a],[o])=>a.localeCompare(o))){const a=Xd(s);a.toLowerCase().endsWith(".mp3")&&(a.startsWith("stage__")?e.push({name:a,url:r}):a.startsWith("boss__")?t??={name:a,url:r}:a.startsWith("ending__")&&(n??={name:a,url:r}))}return{stage:e,boss:t,ending:n}}function Yd(i,e,t=Math.random){const n=i.stage.length>1?i.stage.filter(s=>s.url!==e):i.stage;return n.length===0?null:n[Math.min(n.length-1,Math.floor(t()*n.length))].url}const $d=""+new URL("boss__Industrial_Crucifixion_3-BFcSoVnC.mp3",import.meta.url).href,Zd=""+new URL("ending__Unbreakable_Horizon-D8YHearF.mp3",import.meta.url).href,Jd=""+new URL("stage__Acid_Terminal-ByqgWxlY.mp3",import.meta.url).href,Kd=""+new URL("stage__Action_Type.E-BKtzNs4w.mp3",import.meta.url).href,Qd=""+new URL("stage__Addictive_Waveform-CQYRlsMB.mp3",import.meta.url).href,jd=""+new URL("stage__Chrome_Rush-C00m9BGD.mp3",import.meta.url).href,ef=""+new URL("stage__Circle_Accelerate-5fI8_ex0.mp3",import.meta.url).href,tf=""+new URL("stage__Cold_Data-BQR7tZaN.mp3",import.meta.url).href,nf=""+new URL("stage__Dance_Dance_Dance-CvKlt21j.mp3",import.meta.url).href,sf=""+new URL("stage__Device_Pressure-7rGdVisc.mp3",import.meta.url).href,rf=""+new URL("stage__Dimensional_Fold-DcrUfvYP.mp3",import.meta.url).href,af=""+new URL("stage__Dive_To_Waves-Cg9Y4Ejs.mp3",import.meta.url).href,of=""+new URL("stage__Dystopian_Walker_3-BQ6bnk5f.mp3",import.meta.url).href,lf=""+new URL("stage__Embers_of_a_Vanishing_Sky-FqPhHeNL.mp3",import.meta.url).href,cf=""+new URL("stage__Eternal_Flame-C1vRpmmT.mp3",import.meta.url).href,hf=""+new URL("stage__Euphoria_Walk-pyZSM2ae.mp3",import.meta.url).href,uf=""+new URL("stage__Harmless_Points-52a94FKe.mp3",import.meta.url).href,df=""+new URL("stage__Helix_Path-CImi4BqQ.mp3",import.meta.url).href,ff=""+new URL("stage__Ignite_the_Floor-XxtHwLc6.mp3",import.meta.url).href,pf=""+new URL("stage__Liquid_City-CsyHbOtJ.mp3",import.meta.url).href,mf=""+new URL("stage__Matrix_Crisis-D3BmMVRV.mp3",import.meta.url).href,gf=""+new URL("stage__Neo_Acid_City-asX58dAC.mp3",import.meta.url).href,_f=""+new URL("stage__Party_Mafia-uY9UywnQ.mp3",import.meta.url).href,vf=""+new URL("stage__Phantom_City-E8uux6V7.mp3",import.meta.url).href,xf=""+new URL("stage__Phantom_Protocol-CkNKxxWU.mp3",import.meta.url).href,Sf=""+new URL("stage__Power_of_Justice-Dmq0EX9h.mp3",import.meta.url).href,yf=""+new URL("stage__Sky_High_Refrain-BdeC9Tf-.mp3",import.meta.url).href,Mf=""+new URL("stage__Space_Disco-5m0WLkRe.mp3",import.meta.url).href,bf=""+new URL("stage__Star_Trail-Dk0iUOmu.mp3",import.meta.url).href,wf=""+new URL("stage__State_of_Intersecting-kOE6Qvoi.mp3",import.meta.url).href,Ef=""+new URL("stage__System_Breach_3-BKZ8fONk.mp3",import.meta.url).href,Tf=""+new URL("stage__Time_Travel-BAZVa5xr.mp3",import.meta.url).href,Af=""+new URL("stage__Twilight_Zone-CnjWfJ8P.mp3",import.meta.url).href,Rf=""+new URL("stage__ZombieRock-QvKuifKz.mp3",import.meta.url).href,Cf=""+new URL("stage__cyber-story-6_e09jUD.mp3",import.meta.url).href,gs=qd(Object.assign({"../assets/bgm/boss__Industrial_Crucifixion_3.mp3":$d,"../assets/bgm/ending__Unbreakable_Horizon.mp3":Zd,"../assets/bgm/stage__Acid_Terminal.mp3":Jd,"../assets/bgm/stage__Action_Type.E.mp3":Kd,"../assets/bgm/stage__Addictive_Waveform.mp3":Qd,"../assets/bgm/stage__Chrome_Rush.mp3":jd,"../assets/bgm/stage__Circle_Accelerate.mp3":ef,"../assets/bgm/stage__Cold_Data.mp3":tf,"../assets/bgm/stage__Dance_Dance_Dance.mp3":nf,"../assets/bgm/stage__Device_Pressure.mp3":sf,"../assets/bgm/stage__Dimensional_Fold.mp3":rf,"../assets/bgm/stage__Dive_To_Waves.mp3":af,"../assets/bgm/stage__Dystopian_Walker_3.mp3":of,"../assets/bgm/stage__Embers_of_a_Vanishing_Sky.mp3":lf,"../assets/bgm/stage__Eternal_Flame.mp3":cf,"../assets/bgm/stage__Euphoria_Walk.mp3":hf,"../assets/bgm/stage__Harmless_Points.mp3":uf,"../assets/bgm/stage__Helix_Path.mp3":df,"../assets/bgm/stage__Ignite_the_Floor.mp3":ff,"../assets/bgm/stage__Liquid_City.mp3":pf,"../assets/bgm/stage__Matrix_Crisis.mp3":mf,"../assets/bgm/stage__Neo_Acid_City.mp3":gf,"../assets/bgm/stage__Party_Mafia.mp3":_f,"../assets/bgm/stage__Phantom_City.mp3":vf,"../assets/bgm/stage__Phantom_Protocol.mp3":xf,"../assets/bgm/stage__Power_of_Justice.mp3":Sf,"../assets/bgm/stage__Sky_High_Refrain.mp3":yf,"../assets/bgm/stage__Space_Disco.mp3":Mf,"../assets/bgm/stage__Star_Trail.mp3":bf,"../assets/bgm/stage__State_of_Intersecting.mp3":wf,"../assets/bgm/stage__System_Breach_3.mp3":Ef,"../assets/bgm/stage__Time_Travel.mp3":Tf,"../assets/bgm/stage__Twilight_Zone.mp3":Af,"../assets/bgm/stage__ZombieRock.mp3":Rf,"../assets/bgm/stage__cyber-story.mp3":Cf})),Pf={Enter:"confirm",Escape:"pause",ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyZ:"a",KeyX:"b",Space:"confirm",KeyC:"hold",Digit1:"item1",Digit2:"item2"};class Lf{constructor(e,t=()=>performance.now(),n=()=>{}){this.emit=e,this.now=t,this.requestPause=n}emit;now;requestPause;diagnostics=[];#e=new Map;#t=new Map;#n=0;change(e,t,n,s,r,a=this.now()){const o=this.#i(n,a),l=this.#t.get(e)??new Set;if(t==="down"){if(this.#e.has(s))return;this.#e.set(s,{action:e,device:r});const h=l.size===0;l.add(s),this.#t.set(e,l),h&&this.emit({action:e,phase:t,time:o,physicalId:s,device:r});return}const c=this.#e.get(s);!c||c.action!==e||(this.#e.delete(s),l.delete(s),l.size===0&&(this.#t.delete(e),this.emit({action:e,phase:t,time:o,physicalId:s,device:r})))}releaseDevice(e,t){const n=[...this.#e.entries()].filter(([r,a])=>a.device===e&&(t===void 0||r.startsWith(t))),s=this.now();for(const[r,a]of n)this.change(a.action,"up",s,r,a.device,s)}releaseAll(){const e=this.now();for(const[t,n]of[...this.#e.entries()])this.change(n.action,"up",e,t,n.device,e)}handleBlur(){this.releaseAll(),this.requestPause("blur")}handleHidden(){this.releaseAll(),this.requestPause("visibility")}handlePointerLoss(){this.releaseDevice("pointer")}disconnectGamepad(e){this.releaseDevice("gamepad",`gamepad:${e}:`),this.requestPause("gamepad-disconnected")}#i(e,t){const n=!Number.isFinite(e)||e<0||Math.abs(e-t)>6e4||e<this.#n;n&&this.diagnostics.push({code:"INVALID_TIMESTAMP",received:e,fallback:t});const s=Math.max(this.#n,n?t:e);return this.#n=s,s}}function go(i){const e=i.target;return i.isComposing||i.keyCode===229||!!e?.isContentEditable||!!e?.closest?.("input, textarea, select")}function _o(i){return["Space","Enter"].includes(i.code)&&!!i.target?.closest?.("button, summary")}class If{constructor(e,t=window,n=Pf){this.router=e,this.target=t,this.actionMap=n,this.#e=s=>{if(s.repeat||go(s)||_o(s))return;const r=this.actionMap[s.code];r&&this.router.change(r,"down",s.timeStamp,`keyboard:${s.code}`,"keyboard")},this.#t=s=>{const r=this.actionMap[s.code];r&&this.router.change(r,"up",s.timeStamp,`keyboard:${s.code}`,"keyboard")},this.#n=()=>this.router.handleBlur(),t.addEventListener("keydown",this.#e),t.addEventListener("keyup",this.#t),t.addEventListener("blur",this.#n)}router;target;actionMap;#e;#t;#n;dispose(){this.target.removeEventListener("keydown",this.#e),this.target.removeEventListener("keyup",this.#t),this.target.removeEventListener("blur",this.#n),this.router.releaseDevice("keyboard")}}const Df={0:"confirm",1:"cancel",2:"item1",3:"item2",4:"a",5:"b",6:"hold",8:"panel",9:"pause",12:"up",13:"down",14:"left",15:"right"},Vs={press:.5,release:.35,lookDeadzone:.2,lookRate:.625};function Nf(i,e,t,n=Vs.press,s=Vs.release){const r=Math.abs(i),a=Math.abs(e);if(t){const o=t==="left"?-i:t==="right"?i:t==="up"?-e:e,l=t==="left"||t==="right"?a:r;if(o>=s&&o>=l)return t}return Math.max(r,a)<n?null:r>=a?i<0?"left":"right":e<0?"up":"down"}function Uf(i,e){return Math.abs(i)<=Vs.lookDeadzone?0:i*Vs.lookRate*e}class Ff{constructor(e,t=window,n=()=>{}){this.router=e,this.target=t,this.onActivity=n,this.#n=s=>{this.#e.forEach(r=>{r.startsWith(`gamepad:${s.gamepad.index}:`)&&this.#e.delete(r)}),this.#t.delete(s.gamepad.index),this.router.disconnectGamepad(s.gamepad.index)},t.addEventListener("gamepaddisconnected",this.#n)}router;target;onActivity;#e=new Set;#t=new Map;#n;#i=0;get look(){return this.#i}poll(e=navigator.getGamepads()){const t=performance.now();let n=0;for(const s of e){if(!s)continue;let r=!1;for(const[c,h]of Object.entries(Df)){const f=Number(c),u=`gamepad:${s.index}:${f}`,d=s.buttons[f]?.pressed===!0;d&&!this.#e.has(u)?(this.#e.add(u),this.router.change(h,"down",t,u,"gamepad",t),r=!0):!d&&this.#e.delete(u)&&this.router.change(h,"up",t,u,"gamepad",t)}const a=this.#t.get(s.index)??null,o=Nf(s.axes[0]??0,s.axes[1]??0,a);o!==a&&(a&&this.#s(s.index,a,!1,t),o&&(this.#s(s.index,o,!0,t),r=!0),this.#t.set(s.index,o));const l=s.axes[3]??0;Math.abs(l)>Vs.lookDeadzone&&(n===0&&(n=l),r=!0),r&&this.onActivity(s.index)}this.#i=n}dispose(){this.target.removeEventListener("gamepaddisconnected",this.#n),this.router.releaseDevice("gamepad"),this.#e.clear(),this.#t.clear(),this.#i=0}#s(e,t,n,s){const r=`gamepad:${e}:stick-${t}`;n&&!this.#e.has(r)?(this.#e.add(r),this.router.change(t,"down",s,r,"gamepad",s)):!n&&this.#e.delete(r)&&this.router.change(t,"up",s,r,"gamepad",s)}}class Of extends EventTarget{device="default";padIndex=null;usePad(e){this.padIndex=e,this.#e("gamepad")}useDefault(){this.#e("default")}#e(e){this.device!==e&&(this.device=e,this.dispatchEvent(new Event("change")))}}const Bf={up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel"};function kf(i,e,t){return t===0?-1:i<0?e>0?0:t-1:(i+e+t)%t}function zf(i,e,t,n,s){const r=Math.round((i+n*s)/n)*n;return Math.min(t,Math.max(e,Number(r.toFixed(6))))}function ba(i){return[...i.querySelectorAll("button, input")].filter(e=>!e.disabled&&e.getClientRects().length>0)}class Vf{constructor(e,t,n=()=>document.activeElement){this.scope=e,this.back=t,this.active=n}scope;back;active;handle(e){const t=Bf[e];if(!t)return!1;if(t==="cancel")return this.back(),!0;const n=this.scope();if(!n)return!1;const s=ba(n),r=s.indexOf(this.active()),a=r>=0?s[r]:null;if(t==="confirm")return a?(a.click(),!0):(this.focusFirst(),s.length>0);const o=a;if(o?.type==="range"&&(t==="left"||t==="right")){const c=Number(o.min||0),h=Number(o.max||100),f=Number(o.step||1);return o.value=String(zf(Number(o.value),c,h,f,t==="left"?-1:1)),o.dispatchEvent(new Event("input",{bubbles:!0})),!0}const l=s[kf(r,t==="up"||t==="left"?-1:1,s.length)];return l?.focus(),l!==void 0}ensureFocus(){const e=this.scope();if(!e)return;const t=ba(e);t.includes(this.active())||t[0]?.focus()}focusFirst(){const e=this.scope();e&&ba(e)[0]?.focus()}}const si=["I","O","T","S","Z","J","L"],Hf={I:[{x:0,y:0},{x:1,y:0},{x:2,y:0},{x:3,y:0}],O:[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1}],T:[{x:0,y:0},{x:1,y:0},{x:2,y:0},{x:1,y:1}],S:[{x:1,y:0},{x:2,y:0},{x:0,y:1},{x:1,y:1}],Z:[{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:2,y:1}],J:[{x:0,y:0},{x:0,y:1},{x:1,y:1},{x:2,y:1}],L:[{x:2,y:0},{x:0,y:1},{x:1,y:1},{x:2,y:1}]};function gu(i){const e=Math.min(...i.map(n=>n.x)),t=Math.min(...i.map(n=>n.y));return i.map(n=>({x:n.x-e,y:n.y-t})).sort((n,s)=>n.y-s.y||n.x-s.x)}function Gf(i){return gu(i.map(e=>({x:-e.y,y:e.x})))}function Wf(i,e){let t=gu(Hf[i]);if(i!=="O")for(let r=0;r<e;r+=1)t=Gf(t);if(t.length!==4||new Set(t.map(r=>`${r.x},${r.y}`)).size!==4)throw new Error(`Invalid tetromino ${i}/${e}`);const n=Math.max(...t.map(r=>r.x))+1,s=Math.max(...t.map(r=>r.y))+1;return Object.freeze({kind:i,rotation:e,cells:Object.freeze(t),width:n,height:s,left:0,right:n-1})}const _u=new Map;for(const i of si)for(const e of[0,1,2,3])_u.set(`${i}:${e}`,Wf(i,e));function ln(i,e){const t=_u.get(`${i}:${e}`);if(!t)throw new Error(`Unknown tetromino ${i}/${e}`);return t}const Xf=[{piece:"L",rotation:0,column:3},{piece:"S",rotation:0,column:4},{piece:"L",rotation:0,column:3},{piece:"J",rotation:0,column:3},{piece:"O",rotation:1,column:4},{piece:"O",rotation:2,column:3},{piece:"S",rotation:3,column:4},{piece:"I",rotation:1,column:4},{piece:"I",rotation:2,column:3},{piece:"J",rotation:3,column:4},{piece:"Z",rotation:1,column:4},{piece:"T",rotation:2,column:3}],qf=[{piece:"L",rotation:0,column:3},{piece:"T",rotation:0,column:4},{piece:"S",rotation:0,column:3},{piece:"J",rotation:0,column:3},{piece:"O",rotation:2,column:3},{piece:"Z",rotation:0,column:3},{piece:"T",rotation:2,column:3},{piece:"O",rotation:2,column:3},{piece:"Z",rotation:2,column:3},{piece:"S",rotation:0,column:3},{piece:"I",rotation:2,column:3},{piece:"I",rotation:0,column:3},{piece:"J",rotation:3,column:4},{piece:"L",rotation:2,column:3}],Yf=[{piece:"S",rotation:0,column:3},{piece:"O",rotation:2,column:3},{piece:"O",rotation:0,column:3},{piece:"J",rotation:2,column:3},{piece:"S",rotation:0,column:3},{piece:"T",rotation:0,column:3},{piece:"I",rotation:1,column:4},{piece:"I",rotation:2,column:3},{piece:"L",rotation:0,column:3},{piece:"Z",rotation:2,column:3},{piece:"Z",rotation:0,column:3},{piece:"O",rotation:2,column:3},{piece:"T",rotation:0,column:4},{piece:"J",rotation:2,column:3},{piece:"I",rotation:2,column:2},{piece:"L",rotation:0,column:4}],$f=[{piece:"L",rotation:1,column:4},{piece:"Z",rotation:1,column:0},{piece:"I",rotation:1,column:9},{piece:"O",rotation:2,column:3},{piece:"O",rotation:0,column:3},{piece:"L",rotation:2,column:3},{piece:"S",rotation:0,column:4},{piece:"J",rotation:0,column:4},{piece:"T",rotation:2,column:4},{piece:"S",rotation:0,column:4},{piece:"T",rotation:2,column:4},{piece:"Z",rotation:0,column:4},{piece:"J",rotation:2,column:2},{piece:"T",rotation:2,column:3},{piece:"J",rotation:2,column:4},{piece:"I",rotation:1,column:0}],Zf=[{piece:"Z",rotation:1,column:4},{piece:"L",rotation:1,column:0},{piece:"T",rotation:0,column:3},{piece:"J",rotation:2,column:3},{piece:"T",rotation:0,column:3},{piece:"L",rotation:0,column:3},{piece:"I",rotation:1,column:9},{piece:"S",rotation:2,column:4},{piece:"Z",rotation:0,column:4},{piece:"O",rotation:2,column:4},{piece:"O",rotation:0,column:4},{piece:"L",rotation:2,column:4},{piece:"J",rotation:2,column:2},{piece:"T",rotation:3,column:3},{piece:"I",rotation:1,column:0},{piece:"S",rotation:2,column:2},{piece:"J",rotation:2,column:2},{piece:"Z",rotation:0,column:2}],vu=[{id:"B01",durationSec:180,speed:.45,inputRepeatSeconds:.3,seed:11538433,spawns:Xf},{id:"B02",durationSec:180,speed:.5,inputRepeatSeconds:.25,seed:11542530,spawns:qf},{id:"B03",durationSec:210,speed:.55,inputRepeatSeconds:.22,seed:11546627,spawns:Yf},{id:"B04",durationSec:210,speed:.6,inputRepeatSeconds:.18,seed:11550724,spawns:$f},{id:"B05",durationSec:240,speed:.65,inputRepeatSeconds:.15,seed:11554821,spawns:Zf}];function vc(i,e){const t=ln(e.piece,e.rotation),n=Math.floor((10-t.width)/2),s=Math.min(e.rotation,4-e.rotation),r=Math.abs(e.column-n)+s+(e.hold?1:0),o=(Math.max(1,Math.ceil(r*i.inputRepeatSeconds*60))+17)/60;return Number((8/i.speed-o).toFixed(6))}function Jf(i,e,t){const n=ln(e.piece,e.rotation),s=0,r=n.cells.filter(d=>d.y===0),a=new Set(r.map(d=>`${e.column+d.x},0`)),o=[];for(let d=0;d<10;d+=1)a.has(`${d},${s}`)||o.push({x:d,y:s,kind:"normal",hp:1});const l=Number(i.id.slice(1)),c=i.spawns.flatMap((d,m)=>d.piece==="I"?[m]:[]),h=l>=4&&t===c[0]?[1]:l>=4&&t===c[1]?[-1]:[];if(l>=2){const d=1+t%2,m=new Set(n.cells.map(g=>e.column+g.x)),S=Array.from({length:10},(g,p)=>p).filter(g=>!m.has(g)&&h.every(p=>g+p>=0&&g+p<10));for(const g of S.slice(0,d))o.push({x:g,y:5,kind:"armor",hp:2})}if(l>=3){const d=o.findIndex(m=>m.y===0&&m.kind==="normal");d>=0&&(o[d]={...o[d],kind:"ice"})}const f={piece:e.piece,rotation:e.rotation,column:e.column,useHold:e.hold??!1,minimumMarginSeconds:vc(i,e)},u=h.map(d=>{const m={piece:"I",rotation:1,column:d===1?0:9,...e.hold===void 0?{}:{hold:e.hold}};return{delta:d,solution:{piece:m.piece,rotation:m.rotation,column:m.column,useHold:m.hold??!1,minimumMarginSeconds:vc(i,m)}}});return{id:`${i.id}-P${String(t+1).padStart(2,"0")}`,version:1,width:10,rows:8,cells:o,solution:f,allowedShift:h,shiftSolutions:u,defenseDistanceCells:8}}const Kf=vu.flatMap(i=>i.spawns.map((e,t)=>Jf(i,e,t))),Sn=vu.map(i=>({id:i.id,version:1,durationSec:i.durationSec,speed:i.speed,inputRepeatSeconds:i.inputRepeatSeconds,patternIds:i.spawns.map((e,t)=>`${i.id}-P${String(t+1).padStart(2,"0")}`),seed:i.seed}));function xu(i){const e=Sn.findIndex(s=>s.id===i),t=Sn[e];if(!t)throw new Error(`Unknown course ${i}`);const n=t.patternIds.map((s,r)=>{const a=Kf.find(f=>f.id===s),o=r%4===3,l=o?{piece:"I",rotation:1,column:7-e%3}:{piece:a.solution.piece,rotation:a.solution.rotation,column:a.solution.column},c=ln(l.piece,l.rotation),h=[];if(o)for(let f=0;f<10;f+=1)f!==1+e%3&&h.push({x:f,y:0}),f!==l.column&&h.push({x:f,y:1});else{for(let f=0;f<c.height;f+=1)for(let u=0;u<10;u+=1)c.cells.some(d=>u===l.column+d.x&&d.y<=f)||h.push({x:u,y:f});for(const f of new Set(c.cells.map(u=>l.column+u.x)))h.push({x:f,y:-1})}return{id:`${i}-${r+1}`,distance:r*28,cells:h,required:o,solution:l}});return{id:i,waves:n,length:(n.length-1)*28+34,initialSpeed:1.2+e*.1,maxSpeed:(1.2+e*.1)*4}}const Ge={width:10,height:22,shipY:20,shipHeight:2,shipSpeed:12,bulletSpeed:20,fireTicks:15,lockTicks:60,invulnerableTicks:120},Bt=1e-6;class vo{constructor(e,t,n=3){this.stageId=e,this.seed=t,this.course=xu(e),this.state={tick:0,distance:0,speed:this.course.initialSpeed,playerX:4,playerTargetX:4,currentPiece:"I",rotation:0,shield:n,invulnerableTicks:0,score:0,meter:0,clearedRows:0,failure:!1,groups:[],shots:[]},this.#s()}stageId;seed;course;events=[];state;spawned=0;#e=0;#t=0;get complete(){return this.state.distance>=this.course.length&&!this.state.failure}get progress(){return Math.min(1,this.state.distance/this.course.length)}get activeShot(){return this.state.shots.find(e=>e.controllable)}get lockRemaining(){const e=this.activeShot?.lockAt;return e==null?null:Math.max(0,(e-this.state.tick)/60)}select(e){const t=si.indexOf(this.state.currentPiece);this.state.currentPiece=si[(t+e+si.length)%si.length],this.state.rotation=0}move(e){this.state.playerTargetX=Math.max(0,Math.min(9,this.state.playerTargetX+e))}shotCells(e){const t=this.state.groups.find(n=>n.id===e.groupId);return ln(e.piece,e.rotation).cells.map(n=>({x:e.x+n.x,y:e.y+(t?.worldY??0)+n.y}))}fixedCells(){return this.state.groups.flatMap(e=>e.cells.map(t=>({x:t.x,y:e.worldY+t.y})))}preview(){const e=ln(this.state.currentPiece,this.state.rotation),t=Math.min(Math.round(this.state.playerX),Ge.width-e.width);return e.cells.map(n=>({x:t+n.x,y:Ge.shipY-e.height+n.y}))}landingMarker(){const e=this.activeShot;if(e?.groupId!==null&&e!==void 0)return this.shotCells(e).filter(l=>l.y>=-Bt&&l.y<Ge.height);const t=ln(e?.piece??this.state.currentPiece,e?.rotation??this.state.rotation),n=e?.x??Math.min(Math.round(this.state.playerX),Ge.width-t.width),s=e?.y??this.#n(t,n);let r=s/Ge.bulletSpeed,a=0;for(const l of this.state.groups){const c=l.anchored?0:this.state.speed;for(const h of t.cells)for(const f of l.cells){if(n+h.x!==f.x)continue;const d=(s+h.y-(l.worldY+f.y+1))/(Ge.bulletSpeed+c);d<-Bt||d>=r||(r=Math.max(0,d),a=l.worldY+Math.round(s-Ge.bulletSpeed*r-(l.worldY+c*r)))}}return t.cells.map(l=>({x:n+l.x,y:a+l.y})).filter(l=>l.x>=0&&l.x<Ge.width&&l.y>=-Bt&&l.y<Ge.height)}#n(e,t){const n=this.fixedCells().concat(this.state.shots.filter(a=>a.groupId!==null).flatMap(a=>this.shotCells(a))).filter(a=>a.y<Ge.height);let s=Ge.shipY-e.height,r;do{r=!1;for(const a of e.cells)for(const o of n)t+a.x!==o.x||Math.abs(s+a.y-o.y)>=1-Bt||(s=o.y+1-a.y,r=!0)}while(r);return s}#i(e){const t=this.fixedCells().concat(this.state.shots.filter(n=>n.id!==e.id&&n.groupId!==null).flatMap(n=>this.shotCells(n)));return this.shotCells(e).every(n=>n.x>=0&&n.x<Ge.width&&n.y>=-Bt&&n.y+1<=Ge.height+Bt&&!t.some(s=>s.x===n.x&&Math.abs(s.y-n.y)<1-Bt))}rotate(e){const t=this.activeShot;if(!t)return this.state.rotation=(this.state.rotation+e+4)%4,!0;const n=(t.rotation+e+4)%4;for(const s of[0,-1,1,-2,2]){const r={...t,rotation:n,y:t.y+s};if(this.#i(r))return t.rotation=n,t.y=r.y,t.groupId!==null&&this.#c(this.shotCells(t)).size>0&&this.#l(t),!0}return!1}fire(){if(this.state.failure||this.complete||this.state.tick<this.#t)return!1;const e=ln(this.state.currentPiece,this.state.rotation),t={id:++this.#e,piece:e.kind,rotation:e.rotation,x:Math.min(Math.round(this.state.playerX),Ge.width-e.width),y:Ge.shipY-e.height,groupId:null,lockAt:null,controllable:!0},n=this.activeShot;return n&&(n.controllable=!1,n.groupId!==null&&this.#l(n)),t.y=this.#n(e,t.x),this.state.shots.push(t),this.#t=this.state.tick+Ge.fireTicks,t.y>Ge.shipY-e.height+Bt&&this.#a(t,0),!0}laser(e){const t=this.state.groups.filter(n=>n.cells.some(s=>s.x===e&&n.worldY+s.y>=0&&n.worldY+s.y<Ge.height)).sort((n,s)=>Math.max(...s.cells.map(r=>s.worldY+r.y))-Math.max(...n.cells.map(r=>n.worldY+r.y)))[0];return t?(t.cells=t.cells.filter(n=>n.x!==e),!0):!1}tick(e=1){if(this.state.failure||this.complete)return;const t=this.state;t.tick+=1,t.invulnerableTicks=Math.max(0,t.invulnerableTicks-1);const n=t.playerTargetX-t.playerX;t.playerX+=Math.sign(n)*Math.min(Math.abs(n),Ge.shipSpeed/60);const s=.55*Math.min(1,this.progress/.85)+.45*this.progress**3;t.speed=(this.course.initialSpeed+(this.course.maxSpeed-this.course.initialSpeed)*s)*e;const r=t.speed/60;t.distance=Math.min(this.course.length,t.distance+r);for(const a of t.groups)a.anchored||(a.worldY+=r);this.#s(),this.#d();for(const a of[...t.shots])a.groupId===null?this.#a(a):a.lockAt!==null&&t.tick>=a.lockAt&&this.#l(a);this.#f(),t.groups=t.groups.filter(a=>(a.cells=a.cells.filter(o=>a.worldY+o.y<Ge.height+1),a.cells.length>0||t.shots.some(o=>o.groupId===a.id))),t.shots=t.shots.filter(a=>this.shotCells(a).some(o=>o.y<Ge.height))}#s(){for(;this.spawned<this.course.waves.length&&this.course.waves[this.spawned].distance<=this.state.distance;){const e=this.course.waves[this.spawned++];this.state.groups.push({id:e.id,anchored:!1,worldY:-5+this.state.distance-e.distance,cells:e.cells.map(t=>({...t,shot:!1}))})}}#a(e,t=Ge.bulletSpeed/60){const n=e.y-t;let s=n<=0?0:-1/0,r;const a=ln(e.piece,e.rotation).cells;for(const o of this.state.groups){const l=o.cells.map(c=>({x:c.x,y:o.worldY+c.y}));for(const c of this.state.shots)c.id!==e.id&&c.groupId===o.id&&l.push(...this.shotCells(c));for(const c of a)for(const h of l){if(e.x+c.x!==h.x||h.y>=Ge.height)continue;const f=h.y+1-c.y;e.y+c.y>=h.y-Bt&&n<=f+Bt&&f>s&&(s=f,r=o)}}if(s===-1/0){e.y=n;return}r||(r={id:`ceiling-${e.id}`,worldY:0,anchored:!0,cells:[]},this.state.groups.push(r)),e.groupId=r.id,e.y=Math.round(s-r.worldY),e.lockAt=this.state.tick+Ge.lockTicks,this.events.push({type:"contact"}),(!e.controllable||this.#c(this.shotCells(e)).size>0)&&this.#l(e)}#l(e){const t=this.state.groups.find(n=>n.id===e.groupId);if(t){for(const n of ln(e.piece,e.rotation).cells){const s={x:e.x+n.x,y:e.y+n.y,shot:!0};t.cells.some(r=>r.x===s.x&&r.y===s.y)||t.cells.push(s)}this.state.shots=this.state.shots.filter(n=>n.id!==e.id),this.events.push({type:"shot-fixed"}),this.#h()}}#c(e=[]){const t=new Map;for(const n of this.fixedCells().concat(e)){if(n.y<-Bt||n.y>=Ge.height)continue;const s=Math.round(n.y*1e6),r=t.get(s)??new Set;r.add(n.x),t.set(s,r)}return new Set([...t].filter(([,n])=>n.size===Ge.width).map(([n])=>n))}#h(){const e=this.#c();if(e.size!==0){for(const t of this.state.groups)t.cells=t.cells.filter(n=>!e.has(Math.round((t.worldY+n.y)*1e6)));this.state.clearedRows+=e.size,this.state.score+=[0,100,300,500,800][Math.min(4,e.size)],this.state.meter=Math.min(100,this.state.meter+e.size*5),this.events.push({type:"rows-cleared",count:e.size,rows:[...e].map(t=>t/1e6)})}}#d(){for(const e of this.state.groups.filter(t=>!t.anchored))for(const t of[...this.state.groups].filter(n=>n.anchored)){const n=t.cells.map(s=>({x:s.x,y:t.worldY+s.y})).concat(this.state.shots.filter(s=>s.groupId===t.id).flatMap(s=>this.shotCells(s)));if(e.cells.some(s=>n.some(r=>s.x===r.x&&Math.abs(e.worldY+s.y-r.y)<1-Bt))){for(const s of t.cells){const r={...s,y:Math.round(t.worldY+s.y-e.worldY)};e.cells.some(a=>a.x===r.x&&a.y===r.y)||e.cells.push(r)}for(const s of this.state.shots)s.groupId===t.id&&(s.y=Math.round(t.worldY+s.y-e.worldY),s.groupId=e.id);this.state.groups=this.state.groups.filter(s=>s.id!==t.id),this.#h()}}}#f(){this.state.invulnerableTicks>0||!this.fixedCells().some(t=>t.x<this.state.playerX+1-Bt&&t.x+1>this.state.playerX+Bt&&t.y<Ge.shipY+Ge.shipHeight-Bt&&t.y+1>Ge.shipY+Bt)||(this.state.shield=Math.max(0,this.state.shield-1),this.state.invulnerableTicks=Ge.invulnerableTicks,this.state.failure=this.state.shield===0,this.events.push({type:"damage"}))}}const Hn=[{title:"自機を動かす",instruction:"マウスを左右に動かすか、← / →で自機を1列動かしましょう。",tip:"自機は横1マス・縦2マス。画面下のボタンでも操作できます。",commands:["left","right"]},{title:"弾を選ぶ",instruction:"↓ またはホイールを下へ1回動かして、四角いO型を選びましょう。",tip:"↑ ↓ / ホイールで7種類を切り替えます。どの弾も無制限に使えます。",commands:["select-previous","soft-drop"]},{title:"向きを変える",instruction:"右クリックで左回転、右ダブルクリックで右回転。Z / Xも使えます。",tip:"右クリックは0.3秒後に確定。白い半透明マーカーが着弾予定位置です。",commands:["rotate-left","rotate-right"]},{title:"狙って1列を消す",instruction:"自機を1列左へ。マーカーを隙間に合わせ、左クリックかSpaceで発射しましょう。",tip:"第4列から横向きのI型を撃ちます。一列が揃った瞬間に消え、空間が残ります。",commands:["left","right","fire"]},{title:"着弾してから回す",instruction:"左クリックかSpaceで発射。着弾したら右クリックかZで横向きにしましょう。",tip:"この練習では着弾時に停止します。実戦の回転猶予は1秒。次弾でも固定できます。",commands:["fire","rotate-left","rotate-right"]},{title:"連射と上端を確かめる",instruction:"左ボタンかSpaceを長押しして3発以上撃ち、上端に弾が残るのを見ましょう。",tip:"連打でもOK。上端の弾は留まり、後から来るブロックに触れると一緒に流れます。",commands:["left","right","fire","rotate-left","rotate-right","select-previous","soft-drop"]}];class Qf{road=new vo("B01",1);step=0;achieved=!1;complete=!1;#e=0;#t=!1;constructor(){this.retry()}get lesson(){return Hn[this.step]}get waitingForRotation(){return this.step===4&&!this.#t&&this.road.activeShot?.groupId!=null}allows(e){return this.step===4&&(e==="rotate-left"||e==="rotate-right")&&!this.waitingForRotation?!1:!this.achieved&&!this.complete&&this.lesson.commands.includes(e)}command(e){if(!this.allows(e))return!1;if(e==="left"||e==="right")this.road.move(e==="left"?-1:1);else if(e==="select-previous"||e==="soft-drop")this.road.select(e==="select-previous"?-1:1);else if(e==="rotate-left"||e==="rotate-right"){const t=this.road.activeShot?.groupId!=null;if(!this.road.rotate(e==="rotate-left"?-1:1))return!1;t&&(this.#t=!0)}else if(e==="fire"){if(!this.road.fire())return!1;this.#e+=1}return this.#n(),!0}tick(){this.complete||this.achieved||this.waitingForRotation||(this.road.state.invulnerableTicks=2,this.road.tick(0),this.road.state.invulnerableTicks=0,this.#n())}next(){return!this.achieved||this.complete?!1:this.step===Hn.length-1?(this.complete=!0,!0):(this.step+=1,this.retry(),!0)}retry(){if(this.road=new vo("B01",1),this.road.spawned=this.road.course.waves.length,this.road.state.groups=[],this.road.state.speed=0,this.achieved=!1,this.complete=!1,this.#e=0,this.#t=!1,this.step===2&&(this.road.state.currentPiece="L"),this.step===3||this.step===4){const e=this.step===3?3:4,t=6;this.road.state.rotation=this.step===4?1:0,this.road.state.groups=[{id:"practice-gap",worldY:0,anchored:!0,cells:[...Array.from({length:10},(n,s)=>s).filter(n=>n<e||n>=e+4).map(n=>({x:n,y:t,shot:!1})),...Array.from({length:4},(n,s)=>({x:e+s,y:t-1,shot:!1}))]}]}}#n(){const e=this.road.state;this.step===0&&(this.achieved=Math.abs(e.playerX-4)>=.99),this.step===1&&(this.achieved=e.currentPiece==="O"),this.step===2&&(this.achieved=e.rotation!==0),this.step===3&&(this.achieved=e.clearedRows>0),this.step===4&&(this.achieved=this.#t&&e.clearedRows>0),this.step===5&&(this.achieved=this.#e>=3&&e.groups.some(t=>t.anchored&&t.cells.some(n=>n.shot&&n.y===0)))}}const Su={"tutorial-move":{default:"マウスを左右に動かすか、← / →で自機を移動する",gamepad:"左スティックか十字キーの ← → で自機を移動する"},"tutorial-select":{default:"↑ / ↓ またはマウスホイールで7種類の弾を選ぶ。弾数は無制限",gamepad:"十字キーか左スティックの ↑ ↓ で7種類の弾を選ぶ。弾数は無制限"},"tutorial-rotate":{default:"右クリックで左回転、右ダブルクリックで右回転。Z / Xも使えます",gamepad:"LB で左回転、RB で右回転"},"tutorial-fire":{default:"左クリックかSpaceで発射。長押しで連射できる",gamepad:"A で発射。長押しで連射できる"},"tutorial-row-clear":{default:"横1列を埋めると即消去。未完成の弾は接触後1秒だけ回転できる",gamepad:"横1列を埋めると即消去。未完成の弾は接触後1秒だけ回転できる"},"tutorial-boss-action":{default:"ゴール後は対戦パズル。Spaceで落下、CでHOLD",gamepad:"ゴール後は対戦パズル。A で落下、LT で HOLD"},"hud-rotating":{default:"Z / X・右クリックの回転対象",gamepad:"LB / RB の回転対象"},"hud-hold":{default:"HOLD C",gamepad:"HOLD LT"},"hud-items":{default:"Ctrl スロー / Shift レーザー",gamepad:"X スロー / Y レーザー"},"hud-help-title":{default:"マウス操作",gamepad:"パッド操作"},"hud-help":{default:'左右に動かして移動<br><span class="ride-look-help">前へ動かして見下ろし・後ろで戻す<br></span>左ボタン長押しで連射<br>右クリックで左回転<br>右ダブルクリックで右回転',gamepad:'左スティックで移動<br><span class="ride-look-help">右スティックを前へ倒して見下ろし・手前で戻す<br></span>A 長押しで連射<br>LB で左回転<br>RB で右回転'},"hud-ammo-help":{default:"↑ ↓ / ホイールで選択",gamepad:"十字キー ↑ ↓ で選択"},"hud-fire-hold":{default:"左クリック / Space 長押しで連射",gamepad:"A 長押しで連射"},"hud-preview-skip":{default:"Spaceキーでもスキップ",gamepad:"A でもスキップ"},"hud-intro-skip":{default:"Spaceキーでも飛ばせます",gamepad:"A でも飛ばせます"},"ending-skip":{default:"クリック / Space でもスキップ",gamepad:"A でもスキップ"},"touch-rotate-left":{default:"Z 左回転",gamepad:"LB 左回転"},"touch-rotate-right":{default:"X 右回転",gamepad:"RB 右回転"},"touch-hold":{default:"C HOLD",gamepad:"LT HOLD"},"touch-item1":{default:"Ctrl スロー",gamepad:"X スロー"},"touch-item2":{default:"Shift レーザー",gamepad:"Y レーザー"},"touch-fire-boss":{default:"Space 落下",gamepad:"A 落下"},"title-controls":{default:"<span><b>マウス左右 / ← →</b> 移動</span><span><b>マウス前</b> 見下ろし・後ろで戻す</span><span><b>↑ ↓ / ホイール</b> 弾を選ぶ</span><span><b>左クリック / Space</b> 発射・長押しで連射</span><span><b>右クリック / Z</b> 左回転</span><span><b>右ダブルクリック / X</b> 右回転</span>",gamepad:"<span><b>左スティック / 十字 ← →</b> 移動</span><span><b>右スティック</b> 見下ろし</span><span><b>十字 ↑ ↓</b> 弾を選ぶ</span><span><b>A</b> 発射・長押しで連射</span><span><b>LB / RB</b> 左回転 / 右回転</span><span><b>Start</b> 一時停止</span>"},"reason-initial":{default:"↑ ↓ / ホイールで弾を選び、半透明マーカーへ狙って発射",gamepad:"十字キーの ↑ ↓ で弾を選び、半透明マーカーへ狙って発射"},"reason-fired":{default:"発射・Z / Xで最後に撃った弾を回転",gamepad:"発射・LB / RB で最後に撃った弾を回転"},"reason-boss":{default:"BOSS戦: Spaceでハードドロップ、↓でソフトドロップ",gamepad:"BOSS戦: A でハードドロップ、↓ でソフトドロップ"},"lesson-waiting":{default:"着弾して停止中。右クリックかZで横向きにすると一列が揃います。",gamepad:"着弾して停止中。LB で横向きにすると一列が揃います。"},"lesson-boss":{default:"終点のボス戦は対戦パズル。Spaceで落下、CでHOLDします。",gamepad:"終点のボス戦は対戦パズル。A で落下、LT で HOLD します。"},"lesson-pad-hint":{default:"",gamepad:"View ボタンでこのカードのボタンを選べます。B で練習へ戻ります。"}},jf={"tutorial-move":{default:"Move the mouse sideways or use ← / → to steer.",gamepad:"Use the left stick or D-pad ← → to steer."},"tutorial-select":{default:"Select from seven shot types with ↑ / ↓ or the wheel. Ammo is unlimited.",gamepad:"Select from seven shot types with D-pad or left stick ↑ ↓. Ammo is unlimited."},"tutorial-rotate":{default:"Right-click to rotate left; right double-click to rotate right. Or use Z / X.",gamepad:"LB rotates left; RB rotates right."},"tutorial-fire":{default:"Left-click or Space to fire. Hold to keep firing.",gamepad:"A to fire. Hold to keep firing."},"tutorial-row-clear":{default:"Fill a row to clear it instantly. Rotate an unsettled shot for one second after contact.",gamepad:"Fill a row to clear it instantly. Rotate an unsettled shot for one second after contact."},"tutorial-boss-action":{default:"Face a puzzle battle after the finish. Space to drop, C to HOLD.",gamepad:"Face a puzzle battle after the finish. A to drop, LT to HOLD."},"hud-rotating":{default:"Rotate with Z / X or right-click",gamepad:"Rotate with LB / RB"},"hud-hold":{default:"HOLD C",gamepad:"HOLD LT"},"hud-items":{default:"Ctrl SLOW / Shift LASER",gamepad:"X SLOW / Y LASER"},"hud-help-title":{default:"Mouse Controls",gamepad:"Gamepad Controls"},"hud-help":{default:'Move sideways to steer<br><span class="ride-look-help">Forward for overhead view; back to return<br></span>Hold left-click to keep firing<br>Right-click to rotate left<br>Right double-click to rotate right',gamepad:'Steer with the left stick<br><span class="ride-look-help">Right stick forward for overhead view; back to return<br></span>Hold A to keep firing<br>LB to rotate left<br>RB to rotate right'},"hud-ammo-help":{default:"↑ ↓ / Wheel to select",gamepad:"D-pad ↑ ↓ to select"},"hud-fire-hold":{default:"Hold left-click / Space to fire",gamepad:"Hold A to keep firing"},"hud-preview-skip":{default:"Or press Space to skip",gamepad:"Or press A to skip"},"hud-intro-skip":{default:"Or press Space to skip",gamepad:"Or press A to skip"},"ending-skip":{default:"Or click / press Space to skip",gamepad:"Or press A to skip"},"touch-rotate-left":{default:"Z Rotate L",gamepad:"LB Rotate L"},"touch-rotate-right":{default:"X Rotate R",gamepad:"RB Rotate R"},"touch-hold":{default:"C HOLD",gamepad:"LT HOLD"},"touch-item1":{default:"Ctrl SLOW",gamepad:"X SLOW"},"touch-item2":{default:"Shift LASER",gamepad:"Y LASER"},"touch-fire-boss":{default:"Space Drop",gamepad:"A Drop"},"title-controls":{default:"<span><b>Mouse left/right / ← →</b> Move</span><span><b>Mouse forward</b> Overhead view; back to return</span><span><b>↑ ↓ / Wheel</b> Select shot</span><span><b>Left-click / Space</b> Fire; hold to keep firing</span><span><b>Right-click / Z</b> Rotate left</span><span><b>Right double-click / X</b> Rotate right</span>",gamepad:"<span><b>Left stick / D-pad ← →</b> Move</span><span><b>Right stick</b> Overhead view</span><span><b>D-pad ↑ ↓</b> Select shot</span><span><b>A</b> Fire; hold to keep firing</span><span><b>LB / RB</b> Rotate left / right</span><span><b>Start</b> Pause</span>"},"reason-initial":{default:"Select a shot with ↑ ↓ / the wheel. Aim using the translucent marker.",gamepad:"Select a shot with D-pad ↑ ↓. Aim using the translucent marker."},"reason-fired":{default:"Shot fired. Z / X rotates the latest shot.",gamepad:"Shot fired. LB / RB rotates the latest shot."},"reason-boss":{default:"Boss battle: Space to hard drop, ↓ to soft drop.",gamepad:"Boss battle: A to hard drop, ↓ to soft drop."},"lesson-waiting":{default:"Paused on contact. Right-click or Z to turn the shot sideways and complete the row.",gamepad:"Paused on contact. LB turns the shot sideways to complete the row."},"lesson-boss":{default:"A puzzle battle awaits at the finish. Space to drop, C to HOLD.",gamepad:"A puzzle battle awaits at the finish. A to drop, LT to HOLD."},"lesson-pad-hint":{default:"",gamepad:"Press View to select this card's buttons. B returns to practice."}},ep=[{instruction:"左スティックか十字キーの ← → で自機を1列動かしましょう。",tip:Hn[0].tip},{instruction:"十字キーの ↓ を1回押して、四角いO型を選びましょう。",tip:"十字キーの ↑ ↓ で7種類を切り替えます。どの弾も無制限に使えます。"},{instruction:"LB で左回転、RB で右回転しましょう。",tip:"白い半透明マーカーが着弾予定位置です。"},{instruction:"自機を1列左へ。マーカーを隙間に合わせ、A で発射しましょう。",tip:Hn[3].tip},{instruction:"A で発射。着弾したら LB で横向きにしましょう。",tip:Hn[4].tip},{instruction:"A を長押しして3発以上撃ち、上端に弾が残るのを見ましょう。",tip:Hn[5].tip}];function Ln(i,e){return(Kr()==="en"?jf:Su)[i][e]}function Gr(i,e){for(const t of i.querySelectorAll("[data-label]")){const n=t.dataset.label;n in Su&&(t.innerHTML=Ln(n,e))}}function xc(i,e,t){return D(t==="gamepad"?ep[i][e]:Hn[i][e])}const tp=1/60,np=5;class ip{dt;maxSteps;resumeCountdownSeconds;paused=!1;pauseReason=null;#e=0;#t=0;#n;#i;constructor(e){this.dt=e.dt??tp,this.maxSteps=e.maxSteps??np,this.resumeCountdownSeconds=e.resumeCountdownSeconds??3,this.#n=e.update,this.#i=e.overload??(()=>{})}advance(e){if(this.paused||!Number.isFinite(e)||e<=0)return{steps:0,alpha:this.alpha,overloaded:!1};this.#e+=e;let t=0;for(;this.#e+Number.EPSILON>=this.dt&&t<this.maxSteps;)this.#n(this.dt),this.#e-=this.dt,t+=1;const n=e>this.dt*this.maxSteps||this.#e>=this.dt;if(n){const s=this.#e;this.#e=0,this.pause("overload"),this.#i(s)}return{steps:t,alpha:this.alpha,overloaded:n}}pause(e){this.paused=!0,this.pauseReason=e,this.#t=0}start(){this.paused=!1,this.pauseReason=null,this.#t=0,this.#e=0}requestResume(){this.paused&&(this.#t=this.resumeCountdownSeconds)}advanceCountdown(e){return!this.paused||this.#t<=0||e<=0?this.#t:(this.#t=Math.max(0,this.#t-e),this.#t<=1e-9&&(this.#t=0,this.paused=!1,this.pauseReason=null,this.#e=0),this.#t)}get countdownRemaining(){return this.#t}get alpha(){return Math.min(1,Math.max(0,this.#e/this.dt))}}const El=2,sp={volumes:{bgm:.6,se:.7,cue:.8},effects:{vibration:!0,flashing:!0,cameraShake:!0,glow:!0},controller:{rumble:!0}},Sc=()=>({current:null,previous:null});class rp{#e;constructor(e,t=indexedDB){this.#e=new Promise((n,s)=>{const r=t.open(`games-${e}`,1);r.onupgradeneeded=()=>{for(const a of["profiles","runs","settings","assetCache"])r.result.objectStoreNames.contains(a)||r.result.createObjectStore(a,{keyPath:"id"})},r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error??new Error("IndexedDB open failed"))})}async read(e,t){const n=await this.#e;return new Promise((s,r)=>{const o=n.transaction(e,"readonly").objectStore(e).get(t);o.onsuccess=()=>{const l=o.result;s(l?{current:l.current,previous:l.previous}:Sc())},o.onerror=()=>r(o.error??new Error("IndexedDB read failed"))})}async update(e,t,n){const s=await this.#e;return new Promise((r,a)=>{const o=s.transaction(e,"readwrite"),l=o.objectStore(e),c=l.get(t);c.onsuccess=()=>{const h=c.result,f=n(h?{current:h.current,previous:h.previous}:Sc());l.put({id:t,...f})},c.onerror=()=>o.abort(),o.oncomplete=()=>r(),o.onabort=()=>a(o.error??c.error??new Error("IndexedDB update aborted")),o.onerror=()=>a(o.error??new Error("IndexedDB update failed"))})}}class xo{constructor(e,t,n=10*1024*1024){this.store=e,this.validate=t,this.maxBytes=n}store;validate;maxBytes;async save(e,t,n){const s=JSON.stringify(n);if(!this.#e(s))return{ok:!1,reason:"invalid"};try{return await this.store.update(e,t,r=>({current:s,previous:this.#e(r.current)?r.current:r.previous})),{ok:!0}}catch(r){return{ok:!1,reason:r instanceof Error&&r.name==="QuotaExceededError"?"quota":"storage"}}}async load(e,t){const n=await this.store.read(e,t),s=this.#e(n.current);if(s)return{envelope:s,recovered:!1,reason:null};const r=this.#e(n.previous);return r?{envelope:r,recovered:!0,reason:"invalid-current"}:{envelope:null,recovered:!1,reason:n.current===null?"missing":"invalid-current"}}async importJson(e,t,n){const s=this.#e(n);return s?this.save(e,t,s):{ok:!1,reason:"invalid"}}async exportJson(e,t){const n=await this.load(e,t);return n.envelope?JSON.stringify(n.envelope):null}#e(e){if(e===null||new TextEncoder().encode(e).byteLength>this.maxBytes)return null;try{return this.validate(JSON.parse(e))}catch{return null}}}async function ap(i,e,t,n){const s=await i.save(e,t,n);return{result:s,exportJson:s.ok?null:JSON.stringify(n)}}const Qr=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Us=(i,e)=>Object.keys(i).every(t=>e.includes(t))&&e.every(t=>t in i),op=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0&&i<=1;function yc(i){return Qr(i)&&Us(i,["bgm","se","cue"])&&[i.bgm,i.se,i.cue].every(op)}function wa(i,e){return Qr(i)&&Us(i,e)&&e.every(t=>typeof i[t]=="boolean")}function lp(i,e){return t=>{if(!Qr(t)||!Us(t,["schemaVersion","gameId","contentVersion","updatedAt","payload"])||t.gameId!==i||t.contentVersion!==e||typeof t.updatedAt!="number"||!Number.isFinite(t.updatedAt)||t.updatedAt<0)return null;const n=t.payload;return Qr(n)?t.schemaVersion===1?!Us(n,["volumes","effects"])||!yc(n.volumes)||!wa(n.effects,["vibration","flashing","cameraShake"])?null:t:t.schemaVersion===El?!Us(n,["volumes","effects","controller"])||!yc(n.volumes)||!wa(n.effects,["vibration","flashing","cameraShake","glow"])||!wa(n.controller,["rumble"])?null:t:null:null}}function cp(i){if(i.schemaVersion===El)return{payload:i.payload,upgraded:!1};const e=i.payload;return{payload:{volumes:{...e.volumes},effects:{...e.effects,glow:!0},controller:{rumble:!0}},upgraded:!0}}function hp(i,e,t,n){return{schemaVersion:El,gameId:i,contentVersion:e,updatedAt:t,payload:n}}class up{constructor(e,t=null){this.isCurrentGeneration=e,this.registry=t}isCurrentGeneration;registry;#e=null;#t=0;#n=Promise.resolve();async activate(e,t){const n=++this.#t;try{await e.load(this.registry)}catch(s){if(await e.dispose(),!this.#i(n,t))return!1;throw s}return this.#s(async()=>{if(!this.#i(n,t))return await e.dispose(),!1;if(this.#e){const s=this.#e;this.#e=null;try{await this.#a(s)}catch(r){if(await e.dispose(),this.#i(n,t))throw r;return!1}}if(!this.#i(n,t))return await e.dispose(),!1;try{await e.enter()}catch(s){if(await e.dispose(),!this.#i(n,t))return!1;throw s}if(!this.#i(n,t)){try{await this.#a(e)}catch{}return!1}return this.#e=e,!0})}update(e){this.#e?.update(e)}render(e){this.#e?.render(e)}async clear(){this.#t+=1,await this.#s(async()=>{if(!this.#e)return;const e=this.#e;this.#e=null,await this.#a(e)})}#i(e,t){return e===this.#t&&this.isCurrentGeneration(t)}async#s(e){const t=this.#n;let n;this.#n=new Promise(s=>{n=s}),await t;try{return await e()}finally{n()}}async#a(e){let t;try{await e.exit()}catch(n){t=n}try{await e.dispose()}catch(n){if(t===void 0)throw n}if(t!==void 0)throw t}}const dp={BOOT:["TITLE"],TITLE:["SELECT"],SELECT:["LOADING","TITLE"],LOADING:["TUTORIAL","PLAY","ERROR"],TUTORIAL:["PLAY"],PLAY:["PAUSE","RESULT","ENDING"],PAUSE:["PLAY","TITLE"],RESULT:["SELECT","LOADING"],ENDING:["TITLE"],ERROR:["RETRY","TITLE"],RETRY:["LOADING"]};class fp{constructor(e="BOOT"){this.state=e}state;diagnostics=[];transition(e){return dp[this.state].includes(e)?(this.state=e,!0):(this.diagnostics.push({from:this.state,to:e}),!1)}}class pp{#e=0;next(){return this.#e+=1,this.#e}isCurrent(e){return e===this.#e}get current(){return this.#e}}function Mc(i,e){return i.state!=="ERROR"?!1:e==="title"?i.transition("TITLE"):i.transition("RETRY")&&i.transition("LOADING")}function Rt(i,e,t=""){const n=document.createElement("button");return n.type="button",n.textContent=i,n.className=t,n.addEventListener("click",e),n}function mp(i){i.replaceChildren();const e=document.createElement("section");e.className="panel error-panel";const t=document.createElement("h1");t.textContent=D("ブロック・ブレイカーコースター");const n=document.createElement("p");n.role="alert",n.textContent=D("WebGL 2を開始できませんでした。ブラウザを更新し、ハードウェアアクセラレーションを有効にして再読み込みしてください。");const s=Rt(D("ゲームを開始できません"),()=>{},"primary");s.disabled=!0,e.append(t,n,s),i.append(e)}function gp(i,e){i.replaceChildren();const t=document.createElement("section");t.className="title-screen",t.innerHTML=`
    <img class="title-art" src="${new URL(""+new URL("title-coaster-20260921-DXG8eRmu.webp",import.meta.url).href,import.meta.url).href}" alt="" fetchpriority="high">
    <header class="title-masthead"><span class="title-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>${D("パズル × シューティング")}</span><span class="title-edition">${D("全5コース")}</span></header>
    <div class="title-content">
      <p class="title-eyebrow">${D("隙間を狙え。道をひらけ。")}</p>
      <h1 aria-label="${D("ブロック・ブレイカーコースター")}"><span>${D("ブロック・")}</span><span>${D("ブレイカー")}</span><span class="title-coaster">${D("コースター")}</span></h1>
      <p class="title-description">${D("7種類の弾を撃ち込んで、一列をつなげ。")}<br>${D("加速するコースを、どこまで進めるか。")}</p>
      <div class="title-actions"></div>
    </div>
    <footer class="title-footer"><div class="title-controls" data-label="title-controls"><span><b>${D("マウス左右 / ← →")}</b>${D(" 移動")}</span><span><b>${D("マウス前")}</b>${D(" 見下ろし・後ろで戻す")}</span><span><b>${D("↑ ↓ / ホイール")}</b>${D(" 弾を選ぶ")}</span><span><b>${D("左クリック / Space")}</b>${D(" 発射・長押しで連射")}</span><span><b>${D("右クリック / Z")}</b>${D(" 左回転")}</span><span><b>${D("右ダブルクリック / X")}</b>${D(" 右回転")}</span></div></footer>`;const n=_p(e);t.querySelector(".title-actions").append(Rt(D("コースを選ぶ"),e.onStart,"title-start"),Rt(D("チュートリアル"),e.onTutorial,"title-settings"),Rt(D("音量・演出設定"),()=>n.showModal(),"title-settings"));const r=document.createElement("p");r.className="title-audio",r.setAttribute("aria-live","polite"),e.audioState==="failed"?(r.textContent=D("音を有効化できませんでした。無音のままでも進めます。"),r.append(" ",Rt(D("音を再試行"),e.onRetryAudio))):r.textContent=e.audioState==="ready"?D("音声: 有効"):D("開始操作で音声を有効化します。"),t.querySelector(".title-footer").append(r),t.append(mu()),i.append(t,n)}function bc(i,e,t,n){const s=document.createElement("label");s.className="effect-control";const r=document.createElement("span");r.innerHTML=`<b>${i}</b><small>${e}</small>`;const a=document.createElement("input");a.type="checkbox",a.checked=t,a.setAttribute("aria-label",D`${i}を使う`);const o=document.createElement("span");o.className="effect-status",o.setAttribute("aria-hidden","true");const l=()=>{o.textContent=a.checked?D("オン"):D("オフ")};return a.addEventListener("change",()=>{l(),n(a.checked)}),l(),s.append(r,a,o),s}function _p(i){const e=document.createElement("dialog");e.className="settings-dialog",e.setAttribute("aria-labelledby","settings-heading"),e.innerHTML=`
    <header class="settings-header"><div><p class="settings-kicker">${D("自分に合う走り心地へ")}</p><h2 id="settings-heading">${D("音量・演出設定")}</h2></div></header>
    <div class="settings-body"><div class="settings-column"><fieldset class="settings-sound"><legend>${D("サウンド")}</legend></fieldset><fieldset class="settings-controller"><legend>${D("コントローラー")}</legend></fieldset></div><fieldset class="settings-effects"><legend>${D("画面の演出")}</legend></fieldset></div>
    <footer class="settings-footer"><p>${D("変更は自動で保存されます。")}</p></footer>`;const t=Rt(D("閉じる ×"),()=>e.close(),"settings-close");t.autofocus=!0,e.querySelector(".settings-header").append(t);const n={bgm:"BGM",se:D("効果音"),cue:D("合図音")},s={bgm:D("プレイ中の音楽"),se:D("発射・消去・衝突・回転の音"),cue:D("切り替わりを知らせる音")};for(const a of["bgm","se","cue"]){const o=document.createElement("label");o.className="volume-control";const l=document.createElement("span");l.innerHTML=`<b>${n[a]}</b><small>${s[a]}</small>`;const c=document.createElement("output"),h=document.createElement("input");h.type="range",h.min="0",h.max="1",h.step="0.05",h.value=String(i.volumes[a]),h.id=`volume-${a}`,c.htmlFor=h.id,h.setAttribute("aria-label",D`${n[a]}の音量`);const f=()=>{const u=`${Math.round(Number(h.value)*100)}%`;c.value=u,h.setAttribute("aria-valuetext",u),h.style.setProperty("--volume",u)};h.addEventListener("input",()=>{f(),i.onVolume(a,Number(h.value))}),f(),o.append(l,c,h),e.querySelector(".settings-sound").append(o)}const r={vibration:[D("画面振動"),D("衝撃を振動で伝える")],flashing:[D("点滅"),D("アクションを光で強調する")],cameraShake:[D("カメラ揺れ"),D("動きに合わせて視点を揺らす")],glow:[D("光のにじみ"),D("光る部分をにじませる。動きが重いときはオフ")]};for(const a of["vibration","flashing","cameraShake","glow"])e.querySelector(".settings-effects").append(bc(r[a][0],r[a][1],i.effects[a],o=>i.onEffect(a,o)));return e.querySelector(".settings-controller").append(bc(D("コントローラー振動"),D("発射・行消去・被弾を振動で伝える（対応するブラウザのみ）"),i.controller.rumble,i.onRumble)),e.querySelector(".settings-footer").append(Rt(D("タイトルへ戻る"),()=>e.close(),"settings-done")),e.addEventListener("click",a=>{a.target===e&&e.close()}),e.append(mu()),e}function vp(i,e,t="B01",n=D("蒼光の玄関口"),s){i.replaceChildren();const r=document.createElement("section");r.className="panel";const a=document.createElement("h1");a.textContent=D("コース選択");const o=document.createElement("p");o.textContent=D`コース「${n}」を走ります。クリアすると次のコースが開きます。`,r.append(a,o,Rt(`${t} ${n}`,e,"primary")),s&&r.append(Rt(D("タイトルへ戻る"),s)),i.append(r)}function xp(i){i.replaceChildren();const e=document.createElement("section");e.className="panel",e.setAttribute("aria-live","polite");const t=document.createElement("h1");t.textContent=D("読み込み中");const n=document.createElement("p");n.textContent=D("コースを準備しています…"),e.append(t,n),i.append(e)}function Sp(i,e){i.replaceChildren();const t=document.createElement("section");t.className="panel error-panel";const n=document.createElement("h1");n.textContent=D("読み込みエラー");const s=document.createElement("p");s.setAttribute("role","alert"),s.textContent=D("シーンを読み込めませんでした。再試行するかタイトルへ戻ってください。"),t.append(n,s,Rt(D("再試行"),e.onRetry,"primary"),Rt(D("タイトルへ戻る"),e.onTitle)),i.append(t)}function yp(i,e){const t=document.createElement("aside");t.className="runtime-notice",t.setAttribute("data-audio-failure","true"),t.setAttribute("role","status");const n=document.createElement("p");n.textContent=D("音を有効化できませんでした。無音のまま進めます。画面をクリックするか、いずれかのキーを押すと音が出ます。"),t.append(n,Rt(D("音を再試行"),e)),i.append(t)}function Mp(i,e,t){const n=document.createElement("aside");n.className="runtime-notice error-panel",n.setAttribute("data-save-failure","true"),n.setAttribute("role","alert");const s=document.createElement("p");s.textContent=D(e==="quota"?"保存容量が不足しています。設定JSONを書き出して保管してください。":"設定を保存できませんでした。設定JSONを書き出して保管してください。"),n.append(s,Rt(D("設定JSONを書き出す"),t)),i.append(n)}function bp(i,e){const t=document.createElement("section");t.className="pause-overlay",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","pause-heading");const n=document.createElement("h2");n.id="pause-heading",n.textContent=D("一時停止");const s=document.createElement("p");return s.setAttribute("aria-live","polite"),s.textContent=D("再開すると3秒のカウントダウンが始まります。"),t.append(n,s,Rt(D("3秒後に再開"),i,"primary"),Rt(D("タイトルへ戻る"),e)),document.body.append(t),t.querySelector("button")?.focus(),{overlay:t,countdown:s}}const Ea={Enter:"confirm",Space:"confirm",Escape:"pause",ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",KeyZ:"a",KeyX:"b",KeyC:"hold",ControlLeft:"item1",ControlRight:"item1",ShiftLeft:"item2",ShiftRight:"item2"},wp={left:"left",right:"right",up:"select-previous",down:"soft-drop",a:"rotate-left",b:"rotate-right",confirm:"fire",hold:"hold",item1:"item1",item2:"item2",pause:"pause"};class Ep{#e=[];#t=new Map;#n=!0;setRoadMode(e){this.#n!==e&&this.releaseAll(),this.#n=e}change(e,t,n){const s=wp[e];if(s){if(t==="up"){this.#t.delete(e);return}this.#e.push(s),(s==="left"||s==="right")&&this.#t.set(e,{command:s,interval:50,nextAt:n+150}),s==="fire"&&this.#n&&this.#t.set(e,{command:s,interval:250,nextAt:n+250})}}wheel(e){return!this.#n||!Number.isFinite(e)||e===0?!1:(this.#e.push(e<0?"select-previous":"soft-drop"),!0)}tap(e){this.#e.push(e)}drain(e){for(const t of this.#t.values())for(;t.nextAt<=e;)this.#e.push(t.command),t.nextAt+=t.interval;return this.#e.splice(0)}releaseAll(){this.#t.clear(),this.#e.length=0}}function Tp(i,e){const t=i.device==="gamepad";if(i.action==="pause")return i.phase!=="down"?"ignore":e.state==="PLAY"?"pause":e.state==="PAUSE"&&t?"resume":"ignore";const n=e.state==="PLAY"||e.state==="TUTORIAL";return i.action==="panel"?t&&i.phase==="down"&&n&&e.practice?"panel-toggle":"ignore":t&&(!n||e.panelFocused||e.practiceComplete||e.cardOpen)?i.phase==="down"?"menu":"ignore":n&&e.cardOpen?"ignore":n?"product":"ignore"}const Ap={fire:{duration:40,strong:0,weak:.25},clear:{duration:120,strong:.5,weak:.4},damage:{duration:250,strong:.9,weak:.6},flinch:{duration:150,strong:.6,weak:.3},ceremony:{duration:600,strong:.7,weak:.5},go:{duration:90,strong:.15,weak:.35}},Rp=80;function Cp(i){return i==="go"?"go":i==="fanfare-clear"||i==="fanfare-grand"?"ceremony":i==="fire"||i==="clear"||i==="damage"||i==="flinch"?i:null}function Pp(i,e,t){return!i||e===null?null:t[e]?.vibrationActuator??null}class Lp{constructor(e,t=()=>performance.now()){this.actuator=e,this.now=t}actuator;now;enabled=!0;#e=Number.NEGATIVE_INFINITY;play(e){if(!this.enabled)return!1;const t=this.actuator();if(!t||typeof t.playEffect!="function")return!1;if(e==="fire"){const s=this.now();if(s-this.#e<Rp)return!1;this.#e=s}const n=Ap[e];try{t.playEffect("dual-rumble",{startDelay:0,duration:n.duration,strongMagnitude:n.strong,weakMagnitude:n.weak}).catch(()=>{})}catch{return!1}return!0}}const wc=300;class Ip{#e=null;#t=null;#n=0;#i=null;move(e,t){if(this.#e===null)return this.#e=e,[];this.#n+=(e-this.#e)/Math.max(20,t/20),this.#e=e;const n=Math.trunc(this.#n);return this.#n-=n,Array.from({length:Math.min(9,Math.abs(n))},()=>n<0?"left":"right")}rightClick(e,t,n){const s=this.#i;return s&&n-s.time<wc&&Math.hypot(e-s.x,t-s.y)<=8?(this.#i=null,["rotate-right"]):(this.#i={x:e,y:t,time:n},s?["rotate-left"]:[])}look(e,t){const n=this.#t===null?0:(e-this.#t)/Math.max(1,t);return this.#t=e,n}drain(e){return!this.#i||e-this.#i.time<wc?[]:(this.#i=null,["rotate-left"])}reset(){this.#e=null,this.#t=null,this.#n=0,this.#i=null}}class Dp{constructor(e,t,n,s,r=window,a=()=>{}){this.canvas=e,this.router=t,this.input=n,this.enabled=s,this.target=r,this.onLook=a,this.#n=o=>{if(o.pointerType==="mouse"){if(!this.enabled()){this.reset();return}o.buttons&1||this.#M(),this.#d(this.#e.move(o.clientX,this.canvas.clientWidth)),this.onLook(this.#e.look(o.clientY,this.canvas.clientHeight)),this.#f(o)}},this.#i=o=>{o.pointerType!=="mouse"||!this.#h(o)||o.button!==0&&o.button!==2||(o.preventDefault(),this.#f(o))},this.#s=o=>{o.pointerType==="mouse"&&this.#f(o)},this.#a=o=>{o.pointerType==="mouse"&&o.relatedTarget===null&&this.reset()},this.#l=o=>{this.#h(o)&&o.preventDefault()},r.addEventListener("pointermove",this.#n),r.addEventListener("pointerdown",this.#i),r.addEventListener("pointerup",this.#s),r.addEventListener("pointerout",this.#a),r.addEventListener("pointercancel",this.#c),r.addEventListener("blur",this.#c),r.addEventListener("resize",this.#c),r.addEventListener("contextmenu",this.#l)}canvas;router;input;enabled;target;onLook;#e=new Ip;#t=!1;#n;#i;#s;#a;#l;#c=()=>this.reset();update(e){if(!this.enabled()){this.reset();return}this.#d(this.#e.drain(e))}reset(){this.#e.reset(),this.#t=!1,this.#M()}dispose(){this.reset(),this.target.removeEventListener("pointermove",this.#n),this.target.removeEventListener("pointerdown",this.#i),this.target.removeEventListener("pointerup",this.#s),this.target.removeEventListener("pointerout",this.#a),this.target.removeEventListener("pointercancel",this.#c),this.target.removeEventListener("blur",this.#c),this.target.removeEventListener("resize",this.#c),this.target.removeEventListener("contextmenu",this.#l)}#h(e){return this.enabled()?!(e.target instanceof Element&&e.target.closest('button, a, input, select, textarea, dialog, [role="dialog"], .lesson-card')):!1}#d(e){for(const t of e)this.input.tap(t)}#f(e){e.button===0?e.buttons&1?this.#h(e)&&this.router.change("confirm","down",performance.now(),"mouse:primary","pointer"):this.#M():e.button===2&&(e.buttons&2?this.#t=this.#h(e):(this.#t&&this.#h(e)&&this.#d(this.#e.rightClick(e.clientX,e.clientY,performance.now())),this.#t=!1))}#M(){this.router.change("confirm","up",performance.now(),"mouse:primary","pointer")}}function Tl(i){return i.toLocaleString(Kr()==="en"?"en-US":"ja-JP")}function Ta(i,e=0){const t=ln(i,e);return`<svg viewBox="0 0 44 44" aria-hidden="true">${t.cells.map(n=>`<rect x="${(4-t.width)*5.5+n.x*11+1}" y="${(4-t.height)*5.5+n.y*11+1}" width="9" height="9" rx="1"/>`).join("")}</svg>`}class Np{element=document.createElement("section");#e=new Map;#t="";#n="default";#i="";constructor(e,t,n,s,r,a){this.element.className="game-shell",this.element.innerHTML=`
      <div class="speed-lines" data-speed-lines aria-hidden="true"></div>
      <div class="chain-edge" data-chain-edge aria-hidden="true"></div>
      <header class="game-topbar">
        <div><span class="hud-label">${D("コース")}</span><strong data-hud="stage"></strong><small data-hud="stageLabel"></small></div>
        <div><span class="hud-label">${D("スコア")}</span><strong data-hud="score"></strong></div>
        <div><span class="hud-label">${D("シールド")}</span><strong data-hud="shield"></strong><small data-hud="invulnerable"></small></div>
        <div><span class="hud-label" data-speed-label>${D("速度")}</span><strong data-hud="speed"></strong></div>
        <button type="button" class="hud-pause" data-pause>${D("一時停止")}</button>
      </header>
      <div class="course-progress"><span data-progress></span></div>
      <aside class="ride-preview" data-preview>
        <span class="hud-label">${D("コースプレビュー")}</span><h2 data-preview-label></h2>
        <p>${D("この透明チューブを駆け抜けよう")}</p>
        <button type="button" class="primary" data-skip-preview>${D("プレビューをスキップ")}</button>
        <small data-label="hud-preview-skip">${D("Spaceキーでもスキップ")}</small>
      </aside>
      <div class="ride-countdown" data-countdown aria-live="polite"></div>
      <div class="loop-herald" data-loop-herald role="status" hidden>${D("ループ接近")}</div>
      <aside class="boss-intro" data-boss-intro hidden>
        <span class="hud-label">BOSS</span><h2 data-boss-name></h2>
        <button type="button" class="primary" data-skip-intro>${D("飛ばす")}</button>
        <small data-label="hud-intro-skip">${D("Spaceキーでも飛ばせます")}</small>
      </aside>
      <div class="finale-shade" data-finale-shade></div>
      <aside class="finale-card" data-finale hidden aria-live="polite">
        <h2 data-finale-headline></h2>
        <dl data-finale-rows></dl>
        <p class="finale-record" data-finale-record hidden>NEW RECORD</p>
        <div class="finale-actions">
          <button type="button" class="primary" data-finale-primary></button>
          <button type="button" data-finale-secondary hidden></button>
        </div>
      </aside>
      <aside class="game-side game-side-left">
        <div class="hud-item hud-item-piece"><span class="hud-label">${D("選択中の弾")}</span><strong class="piece-token" data-hud="current"></strong><div class="selected-shape" data-shape></div></div>
        <div class="hud-item"><span class="hud-label" data-label="hud-rotating">${D("Z / X・右クリックの回転対象")}</span><b data-hud="rotating"></b></div>
        <div class="hud-item"><span class="hud-label">${D("白い半透明マーカー")}</span><b>${D("着弾予定位置")}</b></div>
        <div class="hud-item boss-only"><span class="hud-label" data-label="hud-hold">HOLD C</span><strong data-hud="hold"></strong></div>
      </aside>
      <aside class="game-side game-side-right">
        <span class="hud-label">${D("進行")}</span><strong data-hud="phase"></strong><b data-hud="target"></b>
        <span class="hud-label" data-label="hud-items">${D("Ctrl スロー / Shift レーザー")}</span><strong data-hud="items"></strong>
        <span class="hud-label">${D("ゲージ / ボススキル")}</span><strong data-hud="meter"></strong>
        <div class="road-only"><span class="hud-label" data-label="hud-help-title">${D("マウス操作")}</span><br><span data-label="hud-help">${D("左右に動かして移動")}<br><span class="ride-look-help">${D("前へ動かして見下ろし・後ろで戻す")}<br></span>${D("左ボタン長押しで連射")}<br>${D("右クリックで左回転")}<br>${D("右ダブルクリックで右回転")}</span></div>
        <div class="boss-only"><span class="hud-label">${D("次の弾")}</span><strong data-hud="next"></strong></div>
      </aside>
      <p class="game-reason" data-hud="reason"></p>
      <div class="clear-celebration" data-celebration role="status"></div>
      <div class="ammo-bar" aria-label="${D("7種類の弾・上下キーまたはマウスホイールで選択")}">
        ${si.map(o=>`<span class="ammo-piece" data-piece="${o}">${Ta(o)}<b>${o}</b><small>∞</small></span>`).join("")}
        <span class="ammo-help"><span data-label="hud-ammo-help">${D("↑ ↓ / ホイールで選択")}</span><span data-hud="lock"></span></span>
      </div>
      <nav class="touch-controls" aria-label="${D("ゲーム操作")}">
        <button type="button" data-command="left" aria-label="${D("左へ")}">←</button>
        <button type="button" data-command="right" aria-label="${D("右へ")}">→</button>
        <button type="button" data-command="select-previous" class="road-only" aria-label="${D("前の弾を選択")}">${D("↑ 弾")}</button>
        <button type="button" data-command="soft-drop" aria-label="${D("次の弾を選択")}">${D("↓ 弾")}</button>
        <button type="button" data-command="fire" class="primary">${D("発射")}</button>
        <button type="button" data-command="rotate-left" data-label="touch-rotate-left">${D("Z 左回転")}</button>
        <button type="button" data-command="rotate-right" data-label="touch-rotate-right">${D("X 右回転")}</button>
        <button type="button" data-command="hold" class="boss-only" data-label="touch-hold">C HOLD</button>
        <button type="button" data-command="item1" data-label="touch-item1">${D("Ctrl スロー")}</button>
        <button type="button" data-command="item2" data-label="touch-item2">${D("Shift レーザー")}</button>
      </nav>`;for(const o of this.element.querySelectorAll("[data-hud]"))this.#e.set(o.dataset.hud,o);this.element.querySelector("[data-pause]")?.addEventListener("click",n),this.element.querySelector("[data-skip-preview]")?.addEventListener("click",()=>s?.()),this.element.querySelector("[data-skip-intro]")?.addEventListener("click",()=>r?.()),this.element.querySelector("[data-finale-primary]")?.addEventListener("click",()=>a?.("primary")),this.element.querySelector("[data-finale-secondary]")?.addEventListener("click",()=>a?.("secondary"));for(const o of this.element.querySelectorAll("[data-command]")){const l=o.dataset.command;let c=!1;o.addEventListener("pointerdown",f=>{f.button!==0||c||(f.preventDefault(),c=!0,o.setPointerCapture(f.pointerId),t(l,"down",performance.now()))});const h=()=>{c&&(c=!1,t(l,"up",performance.now()))};o.addEventListener("pointerup",h),o.addEventListener("pointercancel",h),o.addEventListener("lostpointercapture",h),o.addEventListener("click",f=>{f.detail===0&&(t(l,"down",performance.now()),t(l,"up",performance.now()))})}e.replaceChildren(this.element)}update(e){this.element.dataset.phase=e.phase;const t=e.phase==="BOSS"||e.finale?.arena===!0,s=e.phase==="PREVIEW"||e.phase==="COUNTDOWN"||e.phase==="BRIEFING"||e.finale!==null;this.element.querySelector("[data-preview]").hidden=e.phase!=="PREVIEW",this.element.querySelector("[data-preview-label]").textContent=D(e.previewLabel??e.stageLabel);const r=this.element.querySelector("[data-countdown]");r.hidden=e.phase!=="COUNTDOWN"&&!e.go,r.classList.toggle("is-go",e.go);const a=e.go?"GO":e.countdown?`${e.countdown}`:"";r.textContent!==a&&(r.textContent=a),this.element.querySelector("[data-loop-herald]").hidden=!e.loopAhead,this.#s("[data-speed-lines]",e.speedLines),this.#s("[data-chain-edge]",e.chainGlow);const o=this.element.querySelector("[data-boss-intro]");o.hidden=e.intro===null,o.classList.toggle("is-revealed",(e.intro??0)>=.4);const l=this.element.querySelector("[data-boss-name]");l.textContent!==e.bossName&&(l.textContent=e.bossName);for(const d of this.element.querySelectorAll("[data-command]"))d.disabled=s;const c={stage:e.stage,stageLabel:e.stageLabel,phase:t?D("ボス戦"):e.phase==="BRIEFING"?D("ボス戦へ"):`${Math.floor(e.progress*100)}%`,score:Tl(e.score),shield:`${"◆".repeat(e.shield)}${"◇".repeat(Math.max(0,3-e.shield))}`,invulnerable:e.invulnerable>0?D`無敵 ${e.invulnerable.toFixed(1)}秒`:"",speed:t?D`${Math.ceil(e.seconds)}秒`:D`${e.speed.toFixed(1)} /秒`,current:e.current+(t?"":" ∞"),hold:e.hold??"—",next:e.next.join("  "),items:e.items.length?e.items.map(d=>D(d)).join(" / "):D("なし"),meter:D`${e.meter}/100 ・ ${e.skills} SP`,target:e.target,reason:e.reason,rotating:e.rotating,lock:e.lock===null?Ln("hud-fire-hold",this.#n):D`固定まで ${e.lock.toFixed(1)}秒`};for(const[d,m]of Object.entries(c)){const S=this.#e.get(d);S&&S.textContent!==m&&(S.textContent=m)}for(const d of this.element.querySelectorAll("[data-piece]"))d.classList.toggle("is-selected",d.dataset.piece===e.current);const h=`${e.current}:${e.rotation}`;if(h!==this.#t){this.#t=h,this.element.querySelector("[data-shape]").innerHTML=Ta(e.current,e.rotation);for(const d of this.element.querySelectorAll("[data-piece]")){const m=d.dataset.piece;d.querySelector("svg").outerHTML=Ta(m,m===e.current?e.rotation:0)}}this.element.querySelector("[data-progress]").style.width=`${e.progress*100}%`,this.element.querySelector("[data-speed-label]").textContent=D(t?"残り時間":"速度");const f=this.element.querySelector("[data-celebration]");f.textContent!==e.celebration&&(f.textContent=e.celebration),f.classList.toggle("is-visible",!!e.celebration),f.classList.toggle("is-warm",e.chainLevel>=2);const u=this.element.querySelector('[data-command="soft-drop"]');u.textContent=D(t?"↓ 落下":"↓ 弾"),u.setAttribute("aria-label",D(t?"ソフトドロップ":"次の弾を選択")),this.element.querySelector('[data-command="fire"]').textContent=t?Ln("touch-fire-boss",this.#n):D("発射");for(const d of[0,1]){const m=this.element.querySelector(`[data-command="item${d+1}"]`),S=d===0?"スロー":"レーザー";m.disabled=s||!e.items.includes(S)}this.#a(e.finale)}#s(e,t){const n=this.element.querySelector(e),s=String(t);n.style.opacity!==s&&(n.style.opacity=s)}#a(e){const t=this.element.querySelector("[data-finale-shade]"),n=e?String(Math.round(e.dim*(e.blackout?100:72))/100):"0";t.style.opacity!==n&&(t.style.opacity=n);const s=this.element.querySelector("[data-finale]"),r=!!e?.visible&&s.hidden;if(s.hidden=!e?.visible,!e?.visible)return;s.dataset.kind=e.kind;const a=JSON.stringify([e.headline,e.rows,e.newRecord,e.primary,e.secondary]);if(a!==this.#i){this.#i=a,s.querySelector("[data-finale-headline]").textContent=e.headline,s.querySelector("[data-finale-rows]").replaceChildren(...e.rows.map(c=>{const h=document.createElement("div"),f=document.createElement("dt"),u=document.createElement("dd");return f.textContent=c.label,u.textContent=c.value,h.append(f,u),h})),s.querySelector("[data-finale-record]").hidden=!e.newRecord,s.querySelector("[data-finale-primary]").textContent=e.primary;const l=s.querySelector("[data-finale-secondary]");l.hidden=e.secondary===null,l.textContent=e.secondary??""}const o=!document.activeElement||document.activeElement===document.body;(r||o)&&s.querySelector("[data-finale-primary]").focus()}setPaused(e){this.element.toggleAttribute("data-paused",e)}setDevice(e){this.#n=e,Gr(this.element,e)}showTutorial(e,t){let n=this.element.querySelector("[data-tutorial]");n||(n=document.createElement("aside"),n.className="tutorial-card",n.dataset.tutorial="true",n.setAttribute("aria-live","polite"),this.element.append(n)),n.textContent=D`操作ガイド ${Math.min(6,e+1)}/6　${t}`}finishTutorial(){this.element.querySelector("[data-tutorial]")?.remove()}}const Al="185",Up=0,Ec=1,Fp=2,Wr=1,Op=2,Ls=3,oi=0,Yt=1,qt=2,In=0,es=1,So=2,Tc=3,Ac=4,Bp=5,xi=100,kp=101,zp=102,Vp=103,Hp=104,Gp=200,Wp=201,Xp=202,qp=203,yo=204,Mo=205,Yp=206,$p=207,Zp=208,Jp=209,Kp=210,Qp=211,jp=212,em=213,tm=214,bo=0,wo=1,Eo=2,is=3,To=4,Ao=5,Ro=6,Co=7,yu=0,nm=1,im=2,Dn=0,Rl=1,Cl=2,Pl=3,Ll=4,Il=5,Dl=6,Nl=7,Mu=300,Ei=301,ss=302,Aa=303,Ra=304,fa=306,Po=1e3,Gn=1001,Lo=1002,Nt=1003,sm=1004,ar=1005,Vt=1006,Ca=1007,yi=1008,nn=1009,bu=1010,wu=1011,Hs=1012,Ul=1013,Un=1014,gn=1015,Kt=1016,Fl=1017,Ol=1018,Gs=1020,Eu=35902,Tu=35899,Au=1021,Ru=1022,_n=1023,qn=1026,Mi=1027,Bl=1028,kl=1029,Ti=1030,zl=1031,Vl=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,Io=35840,Do=35841,No=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,ko=37488,zo=37489,jr=37490,Vo=37491,Ho=37808,Go=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,$o=37814,Zo=37815,Jo=37816,Ko=37817,Qo=37818,jo=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,al=36284,ea=36285,ol=36286,rm=3200,ll=0,am=1,ii="",Zt="srgb",ta="srgb-linear",na="linear",je="srgb",Ni=7680,Rc=519,om=512,lm=513,cm=514,Hl=515,hm=516,um=517,Gl=518,dm=519,cl=35044,Cc="300 es",Cn=2e3,Ws=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pm(){const i=ia("canvas");return i.style.display="block",i}const Pc={};function sa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=Cu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Cu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ts(...i){const e=i.join(" ");e in Pc||(Pc[e]=!0,Ie(...i))}function mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const gm={[bo]:wo,[Eo]:Ro,[To]:Co,[is]:Ao,[wo]:bo,[Ro]:Eo,[Co]:To,[Ao]:is};class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lc=1234567;const Fs=Math.PI/180,Xs=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Wl(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Os(i,e,t){return(1-t)*i+t*e}function xm(i,e,t,n){return Os(i,e,1-Math.exp(-t*n))}function Sm(i,e=1){return e-Math.abs(Wl(i,e*2)-e)}function ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wm(i,e){return i+Math.random()*(e-i)}function Em(i){return i*(.5-Math.random())}function Tm(i){i!==void 0&&(Lc=i);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(i){return i*Fs}function Rm(i){return i*Xs}function Cm(i){return(i&i-1)===0&&i!==0}function Pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const At={DEG2RAD:Fs,RAD2DEG:Xs,generateUUID:Nn,clamp:He,euclideanModulo:Wl,mapLinear:_m,inverseLerp:vm,lerp:Os,damp:xm,pingpong:Sm,smoothstep:ym,smootherstep:Mm,randInt:bm,randFloat:wm,randFloatSpread:Em,seededRandom:Tm,degToRad:Am,radToDeg:Rm,isPowerOfTwo:Cm,ceilPowerOfTwo:Pm,floorPowerOfTwo:Lm,setQuaternionFromProperEuler:Im,normalize:et,denormalize:mn};class ce{static{ce.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],S=r[a+3];if(f!==S||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*S;g<0&&(u=-u,d=-d,m=-m,S=-S,g=-g);let p=1-o;if(g<.9995){const M=Math.acos(g),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+S*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+S*o;const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{L.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new L,Ic=new vn;class Ue{static{Ue.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],S=s[0],g=s[3],p=s[6],M=s[1],E=s[4],x=s[7],T=s[2],w=s[5],P=s[8];return r[0]=a*S+o*M+l*T,r[3]=a*g+o*E+l*w,r[6]=a*p+o*x+l*P,r[1]=c*S+h*M+f*T,r[4]=c*g+h*E+f*w,r[7]=c*p+h*x+f*P,r[2]=u*S+d*M+m*T,r[5]=u*g+d*E+m*w,r[8]=u*p+d*x+m*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/m;return e[0]=f*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=d*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(La.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(La.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Ue,Dc=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){const i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}const Xe=Dm();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class Nm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=ia("canvas")),Ui.width=e.width,Ui.height=e.height;const s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Um=0;class Xl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Fm=0;const Da=new L;class Ht extends Pi{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=Gn,s=Gn,r=Vt,a=yi,o=_n,l=nn,c=Ht.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Nn(),this.name="",this.source=new Xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Po:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Po:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Mu;Ht.DEFAULT_ANISOTROPY=1;class ft{static{ft.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],S=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,x=(d+1)/2,T=(p+1)/2,w=(h+u)/4,P=(f+S)/4,_=(m+g)/4;return E>x&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=P/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=P/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Om extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Ht(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends Om{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Pu extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bm extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oe{static{Oe.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,m,S,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,m,S,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,m=o*h,S=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,m=c*h,S=c*f;t[0]=u+S*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,m=c*h,S=c*f;t[0]=u-S*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,d=a*f,m=o*h,S=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+S,t[1]=l*f,t[5]=S*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=S-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-S*f}else if(e.order==="XZY"){const u=a*l,d=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+S,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,zm)}lookAt(e,t,n){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Kn.crossVectors(n,jt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Kn.crossVectors(n,jt)),Kn.normalize(),or.crossVectors(jt,Kn),s[0]=Kn.x,s[4]=or.x,s[8]=jt.x,s[1]=Kn.y,s[5]=or.y,s[9]=jt.y,s[2]=Kn.z,s[6]=or.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],S=n[6],g=n[10],p=n[14],M=n[3],E=n[7],x=n[11],T=n[15],w=s[0],P=s[4],_=s[8],b=s[12],C=s[1],R=s[5],N=s[9],k=s[13],Y=s[2],B=s[6],V=s[10],H=s[14],J=s[3],ee=s[7],ie=s[11],re=s[15];return r[0]=a*w+o*C+l*Y+c*J,r[4]=a*P+o*R+l*B+c*ee,r[8]=a*_+o*N+l*V+c*ie,r[12]=a*b+o*k+l*H+c*re,r[1]=h*w+f*C+u*Y+d*J,r[5]=h*P+f*R+u*B+d*ee,r[9]=h*_+f*N+u*V+d*ie,r[13]=h*b+f*k+u*H+d*re,r[2]=m*w+S*C+g*Y+p*J,r[6]=m*P+S*R+g*B+p*ee,r[10]=m*_+S*N+g*V+p*ie,r[14]=m*b+S*k+g*H+p*re,r[3]=M*w+E*C+x*Y+T*J,r[7]=M*P+E*R+x*B+T*ee,r[11]=M*_+E*N+x*V+T*ie,r[15]=M*b+E*k+x*H+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],S=e[7],g=e[11],p=e[15],M=l*d-c*u,E=o*d-c*f,x=o*u-l*f,T=a*d-c*h,w=a*u-l*h,P=a*f-o*h;return t*(S*M-g*E+p*x)-n*(m*M-g*T+p*w)+s*(m*E-S*T+p*P)-r*(m*x-S*w+g*P)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],S=e[13],g=e[14],p=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,T=n*l-s*o,w=n*c-r*o,P=s*c-r*l,_=h*S-f*m,b=h*g-u*m,C=h*p-d*m,R=f*g-u*S,N=f*p-d*S,k=u*p-d*g,Y=M*k-E*N+x*R+T*C-w*b+P*_;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/Y;return e[0]=(o*k-l*N+c*R)*B,e[1]=(s*N-n*k-r*R)*B,e[2]=(S*P-g*w+p*T)*B,e[3]=(u*w-f*P-d*T)*B,e[4]=(l*C-a*k-c*b)*B,e[5]=(t*k-s*C+r*b)*B,e[6]=(g*x-m*P-p*E)*B,e[7]=(h*P-u*x+d*E)*B,e[8]=(a*N-o*C+c*_)*B,e[9]=(n*C-t*N-r*_)*B,e[10]=(m*w-S*x+p*M)*B,e[11]=(f*x-h*w-d*M)*B,e[12]=(o*b-a*R-l*_)*B,e[13]=(t*R-n*b+s*_)*B,e[14]=(S*E-m*T-g*M)*B,e[15]=(h*T-f*E+u*M)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,S=a*h,g=a*f,p=o*f,M=l*c,E=l*h,x=l*f,T=n.x,w=n.y,P=n.z;return s[0]=(1-(S+p))*T,s[1]=(d+x)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+E)*P,s[9]=(g-M)*P,s[10]=(1-(u+S))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fi.set(s[0],s[1],s[2]).length();const o=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);const c=1/a,h=1/o,f=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===Cn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ws)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn,l=!1){const c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===Cn)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ws)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fi=new L,dn=new Oe,km=new L(0,0,0),zm=new L(1,1,1),Kn=new L,or=new L,jt=new L,Uc=new Oe,Fc=new vn;class li{constructor(e=0,t=0,n=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vm=0;const Oc=new L,Oi=new vn,On=new Oe,lr=new L,_s=new L,Hm=new L,Gm=new vn,Bc=new L(1,0,0),kc=new L(0,1,0),zc=new L(0,0,1),Vc={type:"added"},Wm={type:"removed"},Bi={type:"childadded",child:null},Na={type:"childremoved",child:null};class wt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new L,t=new li,n=new vn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ue}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(_s,lr,this.up):On.lookAt(lr,_s,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(On),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}wt.DEFAULT_UP=new L(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xm={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,n),p=this._getHandJoint(c,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Wl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fa(a,r,e+1/3),this.g=Fa(a,r,e),this.b=Fa(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Xe.workingToColorSpace(zt.copy(this),e),Math.round(He(zt.r*255,0,255))*65536+Math.round(He(zt.g*255,0,255))*256+Math.round(He(zt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(zt.copy(this),t);const n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Zt){Xe.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,s=zt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(cr);const n=Os(Qn.h,cr.h,t),s=Os(Qn.s,cr.s,t),r=Os(Qn.l,cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ce;Ce.NAMES=Lu;class Yl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new Yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $l{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new $l(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Iu extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new L,Bn=new L,Oa=new L,kn=new L,ki=new L,zi=new L,Hc=new L,Ba=new L,ka=new L,za=new L,Va=new ft,Ha=new ft,Ga=new ft;class hn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Bn.subVectors(n,t),Oa.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(Bn),l=fn.dot(Oa),c=Bn.dot(Bn),h=Bn.dot(Oa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Va.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),Va.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Bn.subVectors(e,t),fn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),fn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,n),zi.subVectors(r,n),Ba.subVectors(e,n);const l=ki.dot(Ba),c=zi.dot(Ba);if(l<=0&&c<=0)return t.copy(n);ka.subVectors(e,s);const h=ki.dot(ka),f=zi.dot(ka);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);za.subVectors(e,r);const d=ki.dot(za),m=zi.dot(za);if(m>=0&&d<=m)return t.copy(r);const S=d*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(zi,o);const g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Hc.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Hc,o);const p=1/(g+S+u);return a=S*p,o=u*p,t.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),ur.subVectors(this.max,vs),Vi.subVectors(e.a,vs),Hi.subVectors(e.b,vs),Gi.subVectors(e.c,vs),jn.subVectors(Hi,Vi),ei.subVectors(Gi,Hi),pi.subVectors(Vi,Gi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-pi.z,pi.y,jn.z,0,-jn.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!Wa(t,Vi,Hi,Gi,ur)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,Vi,Hi,Gi,ur))?!1:(dr.crossVectors(jn,ei),t=[dr.x,dr.y,dr.z],Wa(t,Vi,Hi,Gi,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,hr=new hi,Vi=new L,Hi=new L,Gi=new L,jn=new L,ei=new L,pi=new L,vs=new L,ur=new L,dr=new L,mi=new L;function Wa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Et=new L,fr=new ce;let qm=0;class rn extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Du extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nu extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ke extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ym=new hi,xs=new L,Xa=new L;class Li{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Xa)),this.expandByPoint(xs.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $m=0;const on=new Oe,qa=new wt,Wi=new L,en=new hi,Ss=new hi,Lt=new L;class it extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?Nu:Du)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return qa.lookAt(e),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(en.min,Ss.min),en.expandByPoint(Lt),Lt.addVectors(en.max,Ss.max),en.expandByPoint(Lt)):(en.expandByPoint(Ss.min),en.expandByPoint(Ss.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(e,c),Lt.add(Wi)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new L,l[_]=new L;const c=new L,h=new L,f=new L,u=new ce,d=new ce,m=new ce,S=new L,g=new L;function p(_,b,C){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,C),h.sub(c),f.sub(c),d.sub(u),m.sub(u);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(S.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),o[_].add(S),o[b].add(S),o[C].add(S),l[_].add(g),l[b].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,b=M.length;_<b;++_){const C=M[_],R=C.start,N=C.count;for(let k=R,Y=R+N;k<Y;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const E=new L,x=new L,T=new L,w=new L;function P(_){T.fromBufferAttribute(s,_),w.copy(T);const b=o[_];E.copy(b),E.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(w,b);const R=x.dot(l[_])<0?-1:1;a.setXYZW(_,E.x,E.y,E.z,R)}for(let _=0,b=M.length;_<b;++_){const C=M[_],R=C.start,N=C.count;for(let k=R,Y=R+N;k<Y;k+=3)P(e.getX(k+0)),P(e.getX(k+1)),P(e.getX(k+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){const m=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new rn(u,h,f)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new it,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new L;class ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Jm=0;class ui extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=es,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Uu extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xi;const ys=new L,qi=new L,Yi=new L,$i=new ce,Ms=new ce,Fu=new Oe,pr=new L,bs=new L,mr=new L,Gc=new ce,Ya=new ce,Wc=new ce;class Km extends wt{constructor(e=new Uu){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new it;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zm(t,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new ra(n,3,0,!1)),Xi.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Xi,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),Fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;gr(pr.set(-.5,-.5,0),Yi,a,qi,s,r),gr(bs.set(.5,-.5,0),Yi,a,qi,s,r),gr(mr.set(.5,.5,0),Yi,a,qi,s,r),Gc.set(0,0),Ya.set(1,0),Wc.set(1,1);let o=e.ray.intersectTriangle(pr,bs,mr,!1,ys);if(o===null&&(gr(bs.set(-.5,.5,0),Yi,a,qi,s,r),Ya.set(0,1),o=e.ray.intersectTriangle(pr,mr,bs,!1,ys),o===null))return;const l=e.ray.origin.distanceTo(ys);l<e.near||l>e.far||t.push({distance:l,point:ys.clone(),uv:hn.getInterpolation(ys,pr,bs,mr,Gc,Ya,Wc,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gr(i,e,t,n,s,r){$i.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ms.x=r*$i.x-s*$i.y,Ms.y=s*$i.x+r*$i.y):Ms.copy($i),i.copy(e),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Fu)}const Vn=new L,$a=new L,_r=new L,ti=new L,Za=new L,vr=new L,Ja=new L;class pa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$a.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),ti.copy(this.origin).sub($a);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=ti.dot(this.direction),l=-ti.dot(_r),c=ti.lengthSq(),h=Math.abs(1-a*a);let f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const S=1/h;f*=S,u*=S,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($a).addScaledVector(_r,u),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){Za.subVectors(t,e),vr.subVectors(n,e),Ja.crossVectors(Za,vr);let a=this.direction.dot(Ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,e);const l=o*this.direction.dot(vr.crossVectors(ti,vr));if(l<0)return null;const c=o*this.direction.dot(Za.cross(ti));if(c<0||l+c>a)return null;const h=-o*ti.dot(Ja);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xc=new Oe,gi=new pa,xr=new Li,qc=new L,Sr=new L,yr=new L,Mr=new L,Ka=new L,br=new L,Yc=new L,wr=new L;class We extends wt{constructor(e=new it,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Ka.fromBufferAttribute(f,e),a?br.addScaledVector(Ka,h):br.addScaledVector(Ka.sub(t),h))}t.add(br)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(xr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(xr,qc)===null||gi.origin.distanceToSquared(qc)>(e.far-e.near)**2))&&(Xc.copy(r).invert(),gi.copy(e.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){const g=u[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,T=E;x<T;x+=3){const w=o.getX(x),P=o.getX(x+1),_=o.getX(x+2);s=Er(this,p,e,n,c,h,f,w,P,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){const M=o.getX(g),E=o.getX(g+1),x=o.getX(g+2);s=Er(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){const g=u[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,T=E;x<T;x+=3){const w=x,P=x+1,_=x+2;s=Er(this,p,e,n,c,h,f,w,P,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=m,p=S;g<p;g+=3){const M=g,E=g+1,x=g+2;s=Er(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Qm(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===oi,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:i}}function Er(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sr),i.getVertexPosition(l,yr),i.getVertexPosition(c,Mr);const h=Qm(i,e,t,n,Sr,yr,Mr,Yc);if(h){const f=new L;hn.getBarycoord(Yc,Sr,yr,Mr,f),s&&(h.uv=hn.getInterpolatedAttribute(s,o,l,c,f,new ce)),r&&(h.uv1=hn.getInterpolatedAttribute(r,o,l,c,f,new ce)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};hn.getNormal(Sr,yr,Mr,u.normal),h.face=u,h.barycoord=f}return h}class Ou extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,h=Nt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $c extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zi=new Oe,Zc=new Oe,Tr=[],Jc=new hi,jm=new Oe,ws=new We,Es=new Li;class Pn extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Jc.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Jc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Es.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Zc.multiplyMatrices(n,Zi),ws.matrixWorld=Zc,ws.raycast(e,Tr);for(let a=0,o=Tr.length;a<o;a++){const l=Tr[a];l.instanceId=r,l.object=this,t.push(l)}Tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ou(new Float32Array(s*this.count),s,this.count,Bl,gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qa=new L,eg=new L,tg=new Ue;class vi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Qa.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Li,ng=new ce(.5,.5),Ar=new L;class Zl{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],S=r[9],g=r[10],p=r[11],M=r[12],E=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-m,T-M).normalize(),s[1].setComponents(c+a,d+h,p+m,T+M).normalize(),s[2].setComponents(c+o,d+f,p+S,T+E).normalize(),s[3].setComponents(c-o,d-f,p-S,T-E).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,p-g,T-x).normalize();else if(s[4].setComponents(c-l,d-u,p-g,T-x).normalize(),t===Cn)s[5].setComponents(c+l,d+u,p+g,T+x).normalize();else if(t===Ws)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=ng.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ci extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new L,oa=new L,Kc=new Oe,Ts=new pa,Rr=new Li,ja=new L,Qc=new L;class ma extends wt{constructor(e=new it,t=new ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new ke(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,e.ray.intersectsSphere(Rr)===!1)return;Kc.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(Kc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let S=d,g=m-1;S<g;S+=c){const p=h.getX(S),M=h.getX(S+1),E=Cr(this,e,Ts,l,p,M,S);E&&t.push(E)}if(this.isLineLoop){const S=h.getX(m-1),g=h.getX(d),p=Cr(this,e,Ts,l,S,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let S=d,g=m-1;S<g;S+=c){const p=Cr(this,e,Ts,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Cr(this,e,Ts,l,m-1,d,m-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Cr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),oa.fromBufferAttribute(o,r),t.distanceSqToSegment(aa,oa,ja,Qc)>n)return;ja.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ja);if(!(c<e.near||c>e.far))return{distance:c,point:Qc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const jc=new L,eh=new L;class la extends ma{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jc.fromBufferAttribute(t,s),eh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jc.distanceTo(eh);e.setAttribute("lineDistance",new ke(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ig extends ma{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jl extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new Oe,hl=new pa,Pr=new Li,Lr=new L;class Bu extends wt{constructor(e=new it,t=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;th.copy(s).invert(),hl.copy(e.ray).applyMatrix4(th);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,S=d;m<S;m++){const g=c.getX(m);Lr.fromBufferAttribute(f,g),nh(Lr,g,l,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,S=d;m<S;m++)Lr.fromBufferAttribute(f,m),nh(Lr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nh(i,e,t,n,s,r,a){const o=hl.distanceSqToPoint(i);if(o<t){const l=new L;hl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ku extends Ht{constructor(e=[],t=Ei,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sg extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends Ht{constructor(e,t,n=Un,s,r,a,o=Nt,l=Nt,c,h=qn,f=1){if(h!==qn&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class rg extends rs{constructor(e,t=Un,n=Ei,s,r,a=Nt,o=Nt,l,c=qn){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zu extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dt extends it{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function m(S,g,p,M,E,x,T,w,P,_,b){const C=x/P,R=T/_,N=x/2,k=T/2,Y=w/2,B=P+1,V=_+1;let H=0,J=0;const ee=new L;for(let ie=0;ie<V;ie++){const re=ie*R-k;for(let xe=0;xe<B;xe++){const Le=xe*C-N;ee[S]=Le*M,ee[g]=re*E,ee[p]=Y,c.push(ee.x,ee.y,ee.z),ee[S]=0,ee[g]=0,ee[p]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(xe/P),f.push(1-ie/_),H+=1}}for(let ie=0;ie<_;ie++)for(let re=0;re<P;re++){const xe=u+re+B*ie,Le=u+re+B*(ie+1),at=u+(re+1)+B*(ie+1),qe=u+(re+1)+B*ie;l.push(xe,Le,qe),l.push(Le,at,qe),J+=6}o.addGroup(d,J,b),d+=J,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ga extends it{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,S=s+1,g=new L,p=new L;for(let M=0;M<=m;M++){let E=0,x=0,T=0,w=0;if(M<=n){const b=M/n,C=b*Math.PI/2;x=-h-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),E=b*f}else if(M<=n+r){const b=(M-n)/r;x=-h+b*t,T=e,w=0,E=f+b*u}else{const b=(M-n-r)/n,C=b*Math.PI/2;x=h+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),E=f+u+b*f}const P=Math.max(0,Math.min(1,E/d));let _=0;M===0?_=.5/s:M===m&&(_=-.5/s);for(let b=0;b<=s;b++){const C=b/s,R=C*Math.PI*2,N=Math.sin(R),k=Math.cos(R);p.x=-T*k,p.y=x,p.z=T*N,o.push(p.x,p.y,p.z),g.set(-T*k,w,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+_,P)}if(M>0){const b=(M-1)*S;for(let C=0;C<s;C++){const R=b+C,N=b+C+1,k=M*S+C,Y=M*S+C+1;a.push(R,N,k),a.push(N,Y,k)}}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ai extends it{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let m=0;const S=[],g=n/2;let p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(d,2));function M(){const x=new L,T=new L;let w=0;const P=(t-e)/n;for(let _=0;_<=r;_++){const b=[],C=_/r,R=C*(t-e)+e;for(let N=0;N<=s;N++){const k=N/s,Y=k*l+o,B=Math.sin(Y),V=Math.cos(Y);T.x=R*B,T.y=-C*n+g,T.z=R*V,f.push(T.x,T.y,T.z),x.set(B,P,V).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-C),b.push(m++)}S.push(b)}for(let _=0;_<s;_++)for(let b=0;b<r;b++){const C=S[b][_],R=S[b+1][_],N=S[b+1][_+1],k=S[b][_+1];(e>0||b!==0)&&(h.push(C,R,k),w+=3),(t>0||b!==r-1)&&(h.push(R,N,k),w+=3)}c.addGroup(p,w,0),p+=w}function E(x){const T=m,w=new ce,P=new L;let _=0;const b=x===!0?e:t,C=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*C,0),u.push(0,C,0),d.push(.5,.5),m++;const R=m;for(let N=0;N<=s;N++){const Y=N/s*l+o,B=Math.cos(Y),V=Math.sin(Y);P.x=b*V,P.y=g*C,P.z=b*B,f.push(P.x,P.y,P.z),u.push(0,C,0),w.x=B*.5+.5,w.y=V*.5*C+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){const k=T+N,Y=R+N;x===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),_+=3}c.addGroup(p,_,x===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xn extends Ai{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new xn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tr extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const E=new L,x=new L,T=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],x),d(t[w+2],T),l(E,x,T,M)}function l(M,E,x,T){const w=T+1,P=[];for(let _=0;_<=w;_++){P[_]=[];const b=M.clone().lerp(x,_/w),C=E.clone().lerp(x,_/w),R=w-_;for(let N=0;N<=R;N++)N===0&&_===w?P[_][N]=b:P[_][N]=b.clone().lerp(C,N/R)}for(let _=0;_<w;_++)for(let b=0;b<2*(w-_)-1;b++){const C=Math.floor(b/2);b%2===0?(u(P[_][C+1]),u(P[_+1][C]),u(P[_][C])):(u(P[_][C+1]),u(P[_+1][C+1]),u(P[_+1][C]))}}function c(M){const E=new L;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const M=new L;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const x=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}m(),f()}function f(){for(let M=0;M<a.length;M+=6){const E=a[M+0],x=a[M+2],T=a[M+4],w=Math.max(E,x,T),P=Math.min(E,x,T);w>.9&&P<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,E){const x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function m(){const M=new L,E=new L,x=new L,T=new L,w=new ce,P=new ce,_=new ce;for(let b=0,C=0;b<r.length;b+=9,C+=6){M.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),w.set(a[C+0],a[C+1]),P.set(a[C+2],a[C+3]),_.set(a[C+4],a[C+5]),T.copy(M).add(E).add(x).divideScalar(3);const R=g(T);S(w,C+0,M,R),S(P,C+2,E,R),S(_,C+4,x,R)}}function S(M,E,x,T){T<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.vertices,e.indices,e.radius,e.detail)}}class Kl extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kl(e.radius,e.detail)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],a=[],o=new L,l=new Oe;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(He(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ql extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ag extends Ql{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ih=new L,sh=new L,eo=new jl,to=new jl,no=new jl;class og extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sh.subVectors(s[0],s[1]).add(s[0]),c=sh);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ih),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),S=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),eo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,S,g),to.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,S,g),no.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,S,g)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),to.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),no.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(eo.calc(l),to.calc(l),no.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function lg(i,e){const t=1-i;return t*t*e}function cg(i,e){return 2*(1-i)*i*e}function hg(i,e){return i*i*e}function Bs(i,e,t,n){return lg(i,e)+cg(i,t)+hg(i,n)}function ug(i,e){const t=1-i;return t*t*t*e}function dg(i,e){const t=1-i;return 3*t*t*i*e}function fg(i,e){return 3*(1-i)*i*i*e}function pg(i,e){return i*i*i*e}function ks(i,e,t,n,s){return ug(i,e)+dg(i,t)+fg(i,n)+pg(i,s)}class Vu extends Fn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mg extends Fn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y),ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hu extends Fn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gg extends Fn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends Fn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _g extends Fn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y),Bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wu extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(rh(o,l.x,c.x,h.x,f.x),rh(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var ah=Object.freeze({__proto__:null,ArcCurve:ag,CatmullRomCurve3:og,CubicBezierCurve:Vu,CubicBezierCurve3:mg,EllipseCurve:Ql,LineCurve:Hu,LineCurve3:gg,QuadraticBezierCurve:Gu,QuadraticBezierCurve3:_g,SplineCurve:Wu});class vg extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ah[s.type]().fromJSON(s))}return this}}class oh extends vg{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Gu(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Vu(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Ql(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xu extends oh{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new oh().fromJSON(s))}return this}}function xg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=qu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){const d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return qs(r,a,t,o,l,c,0),a}function qu(i,e,t,n,s){let r;if(s===Ug(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lh(a/n|0,i[a],i[a+1],r);return r&&as(r,r.next)&&($s(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(as(t,t.next)||pt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Cg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?yg(i,n,s,r):Sg(i)){e.push(l.i,i.i,c.i),$s(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mg(Ri(i),e),qs(i,e,t,n,s,r,2)):a===2&&bg(i,e,t,n,s,r):qs(Ri(i),e,t,n,s,r,1);break}}}function Sg(i){const e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Is(s,o,r,l,a,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yg(i,e,t,n){const s=i.prev,r=i,a=i.next;if(pt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),S=Math.max(o,l,c),g=Math.max(h,f,u),p=ul(d,m,e,t,n),M=ul(S,g,e,t,n);let E=i.prevZ,x=i.nextZ;for(;E&&E.z>=p&&x&&x.z<=M;){if(E.x>=d&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Is(o,h,l,f,c,u,E.x,E.y)&&pt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=d&&x.x<=S&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Is(o,h,l,f,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Is(o,h,l,f,c,u,E.x,E.y)&&pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=S&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Is(o,h,l,f,c,u,x.x,x.y)&&pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!as(n,s)&&$u(n,t,t.next,s)&&Ys(n,s)&&Ys(s,n)&&(e.push(n.i,t.i,s.i),$s(t),$s(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function bg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ig(a,o)){let l=Zu(a,o);a=Ri(a,a.next),l=Ri(l,l.next),qs(a,e,t,n,s,r,0),qs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wg(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lg(c))}s.sort(Eg);for(let r=0;r<s.length;r++)t=Tg(s[r],t);return t}function Eg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tg(i,e){const t=Ag(i,e);if(!t)return e;const n=Zu(t,i);return Ri(n,n.next),Ri(t,t.next)}function Ag(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(as(i,t))return t;do{if(as(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Ys(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Rg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Rg(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function Cg(i,e,t,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pg(s)}function Pg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ul(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Is(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Yu(i,e,t,n,s,r,a,o)}function Ig(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Dg(i,e)&&(Ys(i,e)&&Ys(e,i)&&Ng(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||as(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function as(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){const s=Dr(pt(i,e,t)),r=Dr(pt(i,e,n)),a=Dr(pt(t,n,i)),o=Dr(pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ir(i,t,e)||r===0&&Ir(i,n,e)||a===0&&Ir(t,i,n)||o===0&&Ir(t,e,n))}function Ir(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dr(i){return i>0?1:i<0?-1:0}function Dg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ys(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Ng(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zu(i,e){const t=dl(i.i,i.x,i.y),n=dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lh(i,e,t,n){const s=dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Fg{static triangulate(e,t,n=2){return xg(e,t,n)}}class zs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return zs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ch(e),hh(n,e);let a=e.length;t.forEach(ch);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hh(n,t[l]);const o=Fg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ch(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Zs extends tr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zs(e.radius,e.detail)}}class nr extends tr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nr(e.radius,e.detail)}}class di extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],S=[],g=[];for(let p=0;p<h;p++){const M=p*u-a;for(let E=0;E<c;E++){const x=E*f-r;m.push(x,-M,0),S.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const E=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),w=M+1+c*p;d.push(E,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(S,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class ec extends it{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=e;const u=(t-e)/s,d=new L,m=new ce;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let S=0;S<s;S++){const g=S*(n+1);for(let p=0;p<n;p++){const M=p+g,E=M,x=M+n+1,T=M+n+2,w=M+1;o.push(E,x,w),o.push(x,T,w)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class tc extends it{constructor(e=new Xu([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function c(h){const f=s.length/3,u=h.extractPoints(t);let d=u.shape;const m=u.holes;zs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];zs.isClockWise(M)===!0&&(m[g]=M.reverse())}const S=zs.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){const M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=S.length;g<p;g++){const M=S[g],E=M[0]+f,x=M[1]+f,T=M[2]+f;n.push(E,x,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Og(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new tc(n,e.curveSegments)}}function Og(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class os extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new L,u=new L,d=[],m=[],S=[],g=[];for(let p=0;p<=n;p++){const M=[],E=p/n,x=a+E*o,T=e*Math.cos(x),w=Math.sqrt(e*e-T*T);let P=0;p===0&&a===0?P=.5/t:p===n&&l===Math.PI&&(P=-.5/t);for(let _=0;_<=t;_++){const b=_/t,C=s+b*r;f.x=-w*Math.cos(C),f.y=T,f.z=w*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),g.push(b+P,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const E=h[p][M+1],x=h[p][M],T=h[p+1][M],w=h[p+1][M+1];(p!==0||a>0)&&d.push(E,x,w),(p!==n-1||l<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(S,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],f=[],u=new L,d=new L,m=new L;for(let S=0;S<=n;S++){const g=a+S/n*o;for(let p=0;p<=s;p++){const M=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(M),d.y=(e+t*Math.cos(g))*Math.sin(M),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){const p=(s+1)*S+g-1,M=(s+1)*(S-1)+g-1,E=(s+1)*(S-1)+g,x=(s+1)*S+g;l.push(p,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function ls(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(uh(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=ls(i[t]);for(const s in n)e[s]=n[s]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Js={clone:ls,merge:Wt};var kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ut extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ku extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ri extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vg extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hg extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nc extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Gg extends nc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const io=new Oe,dh=new L,fh=new L;class Wg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ws||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nr=new L,Ur=new vn,wn=new L;class Qu extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nr,Ur,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Nr,Ur,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new L,ph=new ce,mh=new ce;class cn extends Qu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cs extends Qu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xg extends Wg{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ju extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Xg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qg extends nc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ji=-90,Ki=1;class Yg extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Ji,Ki,e,t);s.layers=this.layers,this.add(s);const r=new cn(Ji,Ki,e,t);r.layers=this.layers,this.add(r);const a=new cn(Ji,Ki,e,t);a.layers=this.layers,this.add(a);const o=new cn(Ji,Ki,e,t);o.layers=this.layers,this.add(o);const l=new cn(Ji,Ki,e,t);l.layers=this.layers,this.add(l);const c=new cn(Ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class $g extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Zg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Jg(){this._document.hidden===!1&&this.reset()}const gh=new Oe;class Kg{constructor(e,t,n=0,s=1/0){this.ray=new pa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(e,t=!0,n=[]){return fl(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fl(e[s],this,n,t);return n.sort(_h),n}}function _h(i,e){return i.distance-e.distance}function fl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)fl(r[a],e,t,!0)}}class ed{static{ed.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}}class Qg extends la{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ce(n),s=new Ce(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,m=-o;u<=t;u++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);const S=u===r?n:s;S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3,S.toArray(c,d),d+=3}const h=new it;h.setAttribute("position",new ke(l,3)),h.setAttribute("color",new ke(c,3));const f=new ci({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function vh(i,e,t,n){const s=jg(n);switch(t){case Au:return i*e;case Bl:return i*e/s.components*s.byteLength;case kl:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case Ru:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(e,8)/4;case Io:case No:return Math.max(i,8)*Math.max(e,8)/2;case Fo:case Oo:case ko:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case jr:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case nn:case bu:return{byteLength:1,components:1};case Hs:case wu:case Kt:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case Un:case Ul:case gn:return{byteLength:4,components:1};case Eu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);function td(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function e0(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){const m=f[u],S=f[d];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++u,f[u]=S)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){const S=f[d];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,p0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,m0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,T0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,j0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,z_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Sv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Be={alphahash_fragment:t0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:S0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:b0,common:w0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:I0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:k0,fog_fragment:z0,fog_pars_fragment:V0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:K0,lights_physical_fragment:Q0,lights_physical_pars_fragment:j0,lights_fragment_begin:e_,lights_fragment_maps:t_,lights_fragment_end:n_,lightprobes_pars_fragment:i_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:r_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:o_,map_fragment:l_,map_pars_fragment:c_,map_particle_fragment:h_,map_particle_pars_fragment:u_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:f_,morphinstance_vertex:p_,morphcolor_vertex:m_,morphnormal_vertex:g_,morphtarget_pars_vertex:__,morphtarget_vertex:v_,normal_fragment_begin:x_,normal_fragment_maps:S_,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:w_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:R_,opaque_fragment:C_,packing:P_,premultiplied_alpha_fragment:L_,project_vertex:I_,dithering_fragment:D_,dithering_pars_fragment:N_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:O_,shadowmap_pars_vertex:B_,shadowmap_vertex:k_,shadowmask_pars_fragment:z_,skinbase_vertex:V_,skinning_pars_vertex:H_,skinning_vertex:G_,skinnormal_vertex:W_,specularmap_fragment:X_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:$_,transmission_fragment:Z_,transmission_pars_fragment:J_,uv_pars_fragment:K_,uv_pars_vertex:Q_,uv_vertex:j_,worldpos_vertex:ev,background_vert:tv,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:rv,cube_frag:av,depth_vert:ov,depth_frag:lv,distance_vert:cv,distance_frag:hv,equirect_vert:uv,equirect_frag:dv,linedashed_vert:fv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:_v,meshlambert_frag:vv,meshmatcap_vert:xv,meshmatcap_frag:Sv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:bv,meshphong_frag:wv,meshphysical_vert:Ev,meshphysical_frag:Tv,meshtoon_vert:Av,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Lv,shadow_frag:Iv,sprite_vert:Dv,sprite_frag:Nv},ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Rn={basic:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Wt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Wt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Wt([ge.points,ge.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Wt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Wt([ge.common,ge.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Wt([ge.sprite,ge.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Wt([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Wt([ge.lights,ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Rn.physical={uniforms:Wt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Fr={r:0,b:0,g:0},Uv=new Oe,nd=new Ue;nd.set(-1,0,0,0,1,0,0,0,1);function Fv(i,e,t,n,s,r){const a=new Ce(0);let o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){const x=M.backgroundBlurriness>0;E=e.get(E,x)}return E}function m(M){let E=!1;const x=d(M);x===null?g(a,o):x&&x.isColor&&(g(x,1),E=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,E){const x=d(E);x&&(x.isCubeTexture||x.mapping===fa)?(c===void 0&&(c=new We(new dt(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ls(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==je,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new di(2,2),new Ut({name:"BackgroundMaterial",uniforms:ls(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(x.colorSpace)!==je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,E){M.getRGB(Fr,Ju(i)),t.buffers.color.setClear(Fr.r,Fr.g,Fr.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:S,dispose:p}}function Ov(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(R,N,k,Y,B){let V=!1;const H=f(R,Y,k,N);r!==H&&(r=H,c(r.object)),V=d(R,Y,k,B),V&&m(R,Y,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(R,N,k,Y),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,N,k,Y){const B=Y.wireframe===!0;let V=n[N.id];V===void 0&&(V={},n[N.id]=V);const H=R.isInstancedMesh===!0?R.id:0;let J=V[H];J===void 0&&(J={},V[H]=J);let ee=J[k.id];ee===void 0&&(ee={},J[k.id]=ee);let ie=ee[B];return ie===void 0&&(ie=u(l()),ee[B]=ie),ie}function u(R){const N=[],k=[],Y=[];for(let B=0;B<t;B++)N[B]=0,k[B]=0,Y[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:Y,object:R,attributes:{},index:null}}function d(R,N,k,Y){const B=r.attributes,V=N.attributes;let H=0;const J=k.getAttributes();for(const ee in J)if(J[ee].location>=0){const re=B[ee];let xe=V[ee];if(xe===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor)),re===void 0||re.attribute!==xe||xe&&re.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==Y}function m(R,N,k,Y){const B={},V=N.attributes;let H=0;const J=k.getAttributes();for(const ee in J)if(J[ee].location>=0){let re=V[ee];re===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(re=R.instanceColor));const xe={};xe.attribute=re,re&&re.data&&(xe.data=re.data),B[ee]=xe,H++}r.attributes=B,r.attributesNum=H,r.index=Y}function S(){const R=r.newAttributes;for(let N=0,k=R.length;N<k;N++)R[N]=0}function g(R){p(R,0)}function p(R,N){const k=r.newAttributes,Y=r.enabledAttributes,B=r.attributeDivisors;k[R]=1,Y[R]===0&&(i.enableVertexAttribArray(R),Y[R]=1),B[R]!==N&&(i.vertexAttribDivisor(R,N),B[R]=N)}function M(){const R=r.newAttributes,N=r.enabledAttributes;for(let k=0,Y=N.length;k<Y;k++)N[k]!==R[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function E(R,N,k,Y,B,V,H){H===!0?i.vertexAttribIPointer(R,N,k,B,V):i.vertexAttribPointer(R,N,k,Y,B,V)}function x(R,N,k,Y){S();const B=Y.attributes,V=k.getAttributes(),H=N.defaultAttributeValues;for(const J in V){const ee=V[J];if(ee.location>=0){let ie=B[J];if(ie===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),ie!==void 0){const re=ie.normalized,xe=ie.itemSize,Le=e.get(ie);if(Le===void 0)continue;const at=Le.buffer,qe=Le.type,K=Le.bytesPerElement,he=qe===i.INT||qe===i.UNSIGNED_INT||ie.gpuType===Ul;if(ie.isInterleavedBufferAttribute){const se=ie.data,De=se.stride,Ne=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Pe=0;Pe<ee.locationSize;Pe++)p(ee.location+Pe,se.meshPerAttribute);R.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<ee.locationSize;Pe++)g(ee.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Pe=0;Pe<ee.locationSize;Pe++)E(ee.location+Pe,xe/ee.locationSize,qe,re,De*K,(Ne+xe/ee.locationSize*Pe)*K,he)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<ee.locationSize;se++)p(ee.location+se,ie.meshPerAttribute);R.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<ee.locationSize;se++)g(ee.location+se);i.bindBuffer(i.ARRAY_BUFFER,at);for(let se=0;se<ee.locationSize;se++)E(ee.location+se,xe/ee.locationSize,qe,re,xe*K,xe/ee.locationSize*se*K,he)}}else if(H!==void 0){const re=H[J];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(ee.location,re);break;case 3:i.vertexAttrib3fv(ee.location,re);break;case 4:i.vertexAttrib4fv(ee.location,re);break;default:i.vertexAttrib1fv(ee.location,re)}}}}M()}function T(){b();for(const R in n){const N=n[R];for(const k in N){const Y=N[k];for(const B in Y){const V=Y[B];for(const H in V)h(V[H].object),delete V[H];delete Y[B]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;const N=n[R.id];for(const k in N){const Y=N[k];for(const B in Y){const V=Y[B];for(const H in V)h(V[H].object),delete V[H];delete Y[B]}}delete n[R.id]}function P(R){for(const N in n){const k=n[N];for(const Y in k){const B=k[Y];if(B[R.id]===void 0)continue;const V=B[R.id];for(const H in V)h(V[H].object),delete V[H];delete B[R.id]}}}function _(R){for(const N in n){const k=n[N],Y=R.isInstancedMesh===!0?R.id:0,B=k[Y];if(B!==void 0){for(const V in B){const H=B[V];for(const J in H)h(H[J].object),delete H[J];delete B[V]}delete k[Y],Object.keys(k).length===0&&delete n[N]}}}function b(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function Bv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==_n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const _=P===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==nn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==gn&&!_)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:T,samples:w}}function zv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new vi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,E=M*4;let x=p.clippingState||null;l.value=x,x=h(m,u,E,d);for(let T=0;T!==E;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){const S=f!==null?f.length:0;let g=null;if(S!==0){if(g=l.value,m!==!0||g===null){const p=d+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,x=d;E!==S;++E,x+=4)a.copy(f[E]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}const ai=4,xh=[.125,.215,.35,.446,.526,.582],Si=20,Vv=256,As=new cs,Sh=new Ce;let so=null,ro=0,ao=0,oo=!1;const Hv=new L;class yh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Hv}=r;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ro,ao),this._renderer.xr.enabled=oo,e.scissorTest=!1,Qi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Kt,format:_n,colorSpace:ta,depthBuffer:!1},s=Mh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Xv(r,e,t),this._ggxMaterial=Wv(r,e,t)}return s}_compileMaterial(e){const t=new We(new it,e);this._renderer.compile(t,As)}_sceneToCubeUV(e,t,n,s,r){const l=new cn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Sh),f.toneMapping=Dn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new We(new dt,new bt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,g=S.material;let p=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(Sh),p=!0);for(let E=0;E<6;E++){const x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));const T=this._cubeSize;Qi(s,x*T,E>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(S,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ei||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Qi(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,As)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:m}=this,S=this._sizeLods[n],g=3*S*(n>m-ai?n-m+ai:0),p=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Qi(r,g,p,3*S,2*S),s.setRenderTarget(r),s.render(o,As),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Qi(e,g,p,3*S,2*S),s.setRenderTarget(e),s.render(o,As)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=c;const u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),S=r/m,g=isFinite(r)?1+Math.floor(h*S):Si;g>Si&&Ie(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let M=0;for(let P=0;P<Si;++P){const _=P/S,b=Math.exp(-_*_/2);p.push(b),P===0?M+=b:P<g&&(M+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-n;const x=this._sizeLods[s],T=3*x*(s>E-ai?s-E+ai:0),w=4*(this._cubeSize-x);Qi(t,T,w,3*x,2*x),l.setRenderTarget(t),l.render(f,As)}}function Gv(i){const e=[],t=[],n=[];let s=i;const r=i-ai+1+xh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ai?l=xh[a-i+ai-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,S=3,g=2,p=1,M=new Float32Array(S*m*d),E=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){const P=w%3*2/3-1,_=w>2?0:-1,b=[P,_,0,P+2/3,_,0,P+2/3,_+1,0,P,_,0,P+2/3,_+1,0,P,_+1,0];M.set(b,S*m*w),E.set(u,g*m*w);const C=[w,w,w,w,w,w];x.set(C,p*m*w)}const T=new it;T.setAttribute("position",new rn(M,S)),T.setAttribute("uv",new rn(E,g)),T.setAttribute("faceIndex",new rn(x,p)),n.push(new We(T,null)),s>ai&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Mh(i,e,t){const n=new $t(i,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wv(i,e,t){return new Ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_a(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Xv(i,e,t){const n=new Float32Array(Si),s=new L(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function bh(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function wh(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function _a(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class id extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ku(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new dt(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:In});r.uniforms.tEquirect.value=t;const a=new We(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=Vt),new Yg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function qv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Aa||d===Ra)if(e.has(u)){const m=e.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const S=new id(m.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const d=u.mapping,m=d===Aa||d===Ra,S=d===Ei||d===ss;if(m||S){let g=t.get(u);const p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new yh(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const M=u.image;return m&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new yh(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Aa?u.mapping=Ei:d===Ra&&(u.mapping=ss),u}function l(u){let d=0;const m=6;for(let S=0;S<m;S++)u[S]!==void 0&&d++;return d===m}function c(u){const d=u.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Yv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,e,t,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,m=f.attributes.position;let S=0;if(m===void 0)return;if(d!==null){const M=d.array;S=d.version;for(let E=0,x=M.length;E<x;E+=3){const T=M[E+0],w=M[E+1],P=M[E+2];u.push(T,w,w,P,P,T)}}else{const M=m.array;S=m.version;for(let E=0,x=M.length/3-1;E<x;E+=3){const T=E+0,w=E+1,P=E+2;u.push(T,w,w,P,P,T)}}const g=new(m.count>=65535?Nu:Du)(u,1);g.version=S;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Zv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let S=0;for(let g=0;g<d;g++)S+=u[g];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){const n=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let x=o.attributes.position.count*E,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*T*4*f),P=new Pu(w,x,T,f);P.type=gn,P.needsUpdate=!0;const _=E*4;for(let C=0;C<f;C++){const R=g[C],N=p[C],k=M[C],Y=x*T*4*C;for(let B=0;B<R.count;B++){const V=B*_;d===!0&&(s.fromBufferAttribute(R,B),w[Y+V+0]=s.x,w[Y+V+1]=s.y,w[Y+V+2]=s.z,w[Y+V+3]=0),m===!0&&(s.fromBufferAttribute(N,B),w[Y+V+4]=s.x,w[Y+V+5]=s.y,w[Y+V+6]=s.z,w[Y+V+7]=0),S===!0&&(s.fromBufferAttribute(k,B),w[Y+V+8]=s.x,w[Y+V+9]=s.y,w[Y+V+10]=s.z,w[Y+V+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new ce(x,T)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Qv(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const jv={[Rl]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function ex(i,e,t,n,s,r){const a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new rs(e,t):void 0}),o=new $t(e,t,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new it;l.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ke([0,2,0,0,2,0],2));const c=new Ku({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new We(l,c),f=new cs(-1,1,1,-1,0,1);let u=null,d=null,m=!1,S,g=null,p=[],M=!1;this.setSize=function(E,x){a.setSize(E,x),o.setSize(E,x);for(let T=0;T<p.length;T++){const w=p[T];w.setSize&&w.setSize(E,x)}},this.setEffects=function(E){p=E,M=p.length>0&&p[0].isRenderPass===!0;const x=a.width,T=a.height;for(let w=0;w<p.length;w++){const P=p[w];P.setSize&&P.setSize(x,T)}},this.begin=function(E,x){if(m||E.toneMapping===Dn&&p.length===0)return!1;if(g=x,x!==null){const T=x.width,w=x.height;(a.width!==T||a.height!==w)&&this.setSize(T,w)}return M===!1&&E.setRenderTarget(a),S=E.toneMapping,E.toneMapping=Dn,!0},this.hasRenderPass=function(){return M},this.end=function(E,x){E.toneMapping=S,m=!0;let T=a,w=o;for(let P=0;P<p.length;P++){const _=p[P];if(_.enabled!==!1&&(_.render(E,w,T,x),_.needsSwap!==!1)){const b=T;T=w,w=b}}if(u!==E.outputColorSpace||d!==E.toneMapping){u=E.outputColorSpace,d=E.toneMapping,c.defines={},Xe.getTransfer(u)===je&&(c.defines.SRGB_TRANSFER="");const P=jv[d];P&&(c.defines[P]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=T.texture,E.setRenderTarget(g),E.render(h,f),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}const sd=new Ht,pl=new rs(1,1),rd=new Pu,ad=new Bm,od=new ku,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Pt(t,n)}}function ax(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Pt(t,n)}}function ox(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Pt(t,n)}}function lx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function dx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function gx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pl.compareFunction=t.isReversedDepthBuffer()?Gl:Hl,r=pl):r=sd,t.setTexture2D(e||r,s)}function _x(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ad,s)}function vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||od,s)}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function Sx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return xx}}function yx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){const t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function bx(i,e){const t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function wx(i,e){const t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Ex(i,e){const t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tx(i,e){const t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ax(i,e){const t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rx(i,e){i.uniform1iv(this.addr,e)}function Cx(i,e){i.uniform2iv(this.addr,e)}function Px(i,e){i.uniform3iv(this.addr,e)}function Lx(i,e){i.uniform4iv(this.addr,e)}function Ix(i,e){i.uniform1uiv(this.addr,e)}function Dx(i,e){i.uniform2uiv(this.addr,e)}function Nx(i,e){i.uniform3uiv(this.addr,e)}function Ux(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pl:a=sd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ox(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function Bx(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||od,r[a])}function kx(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function zx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return bx;case 35666:return wx;case 35674:return Ex;case 35675:return Tx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}class Vx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class Hx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}}class Gx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Ph(i,e){i.seq.push(e),i.map[e.id]=e}function Wx(i,e,t){const n=i.name,s=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),a=lo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ph(t,c===void 0?new Vx(o,i,e):new Hx(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Gx(o),Ph(t,f)),t=f}}}class Zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Wx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Xx=37297;let qx=0;function Yx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ih=new Ue;function $x(i){Xe._getMatrix(Ih,Xe.workingColorSpace,i);const e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yx(i.getShaderSource(e),o)}else return r}function Zx(i,e){const t=$x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Jx={[Rl]:"Linear",[Cl]:"Reinhard",[Pl]:"Cineon",[Ll]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Il]:"Custom"};function Kx(i,e){const t=Jx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Or=new L;function Qx(){Xe.getLuminanceCoefficients(Or);const i=Or.x.toFixed(4),e=Or.y.toFixed(4),t=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function eS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ds(i){return i!==""}function Nh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(nS,sS)}const iS=new Map;function sS(i,e){let t=Be[e];if(t===void 0){const n=iS.get(e);if(n!==void 0)t=Be[n],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ml(t)}const rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(rS,aS)}function aS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const oS={[Wr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function lS(i){return oS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cS={[Ei]:"ENVMAP_TYPE_CUBE",[ss]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE_UV"};function hS(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":cS[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const uS={[ss]:"ENVMAP_MODE_REFRACTION"};function dS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fS={[yu]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function pS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fS[i.combine]||"ENVMAP_BLENDING_NONE"}function mS(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gS(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=lS(t),c=hS(t),h=dS(t),f=pS(t),u=mS(t),d=jx(t),m=eS(r),S=s.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ds).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(g=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=ml(a),a=Nh(a,t),a=Uh(a,t),o=ml(o),o=Nh(o,t),o=Uh(o,t),a=Fh(a),o=Fh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=M+g+a,x=M+p+o,T=Lh(s,s.VERTEX_SHADER,E),w=Lh(s,s.FRAGMENT_SHADER,x);s.attachShader(S,T),s.attachShader(S,w),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function P(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(S)||"",k=s.getShaderInfoLog(T)||"",Y=s.getShaderInfoLog(w)||"",B=N.trim(),V=k.trim(),H=Y.trim();let J=!0,ee=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,T,w);else{const ie=Dh(s,T,"vertex"),re=Dh(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+ie+`
`+re)}else B!==""?Ie("WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(ee=!1);ee&&(R.diagnostics={runnable:J,programLog:B,vertexShader:{log:V,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(w),_=new Zr(s,S),b=tS(s,S)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(S,Xx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=w,this}let _S=0;class vS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new xS(e),t.set(e,n)),n}}class xS{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}}function SS(i){return i===Ti||i===jr||i===ea}function yS(i,e,t,n,s,r){const a=new ql,o=new vS,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,b,C,R,N,k){const Y=R.fog,B=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,J=e.get(_.envMap||V,H),ee=J&&J.mapping===fa?J.image.height:null,ie=d[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xe=re!==void 0?re.length:0;let Le=0;B.morphAttributes.position!==void 0&&(Le=1),B.morphAttributes.normal!==void 0&&(Le=2),B.morphAttributes.color!==void 0&&(Le=3);let at,qe,K,he;if(ie){const we=Rn[ie];at=we.vertexShader,qe=we.fragmentShader}else{at=_.vertexShader,qe=_.fragmentShader;const we=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,we,vt),K=we.id,he=vt.id}const se=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,tt=!!_.map,ze=!!_.matcap,Qe=!!J,Ze=!!_.aoMap,Ye=!!_.lightMap,mt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,St=!!_.displacementMap,_t=!!_.emissiveMap,ht=!!_.metalnessMap,ut=!!_.roughnessMap,U=_.anisotropy>0,Ft=_.clearcoat>0,Ke=_.dispersion>0,A=_.iridescence>0,v=_.sheen>0,O=_.transmission>0,W=U&&!!_.anisotropyMap,$=Ft&&!!_.clearcoatMap,le=Ft&&!!_.clearcoatNormalMap,ue=Ft&&!!_.clearcoatRoughnessMap,Z=A&&!!_.iridescenceMap,j=A&&!!_.iridescenceThicknessMap,de=v&&!!_.sheenColorMap,Me=v&&!!_.sheenRoughnessMap,me=!!_.specularMap,fe=!!_.specularColorMap,Ae=!!_.specularIntensityMap,X=O&&!!_.transmissionMap,ae=O&&!!_.thicknessMap,I=!!_.gradientMap,oe=!!_.alphaMap,Q=_.alphaTest>0,ne=!!_.alphaHash,pe=!!_.extensions;let te=Dn;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(te=i.toneMapping);const be={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:at,fragmentShader:qe,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:ze,envMap:Qe,envMapMode:Qe&&J.mapping,envMapCubeUVHeight:ee,aoMap:Ze,lightMap:Ye,bumpMap:mt,normalMap:gt,displacementMap:St,emissiveMap:_t,normalMapObjectSpace:gt&&_.normalMapType===am,normalMapTangentSpace:gt&&_.normalMapType===ll,packedNormalMap:gt&&_.normalMapType===ll&&SS(_.normalMap.format),metalnessMap:ht,roughnessMap:ut,anisotropy:U,anisotropyMap:W,clearcoat:Ft,clearcoatMap:$,clearcoatNormalMap:le,clearcoatRoughnessMap:ue,dispersion:Ke,iridescence:A,iridescenceMap:Z,iridescenceThicknessMap:j,sheen:v,sheenColorMap:de,sheenRoughnessMap:Me,specularMap:me,specularColorMap:fe,specularIntensityMap:Ae,transmission:O,transmissionMap:X,thicknessMap:ae,gradientMap:I,opaque:_.transparent===!1&&_.blending===es&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:Q,alphaHash:ne,combine:_.combine,mapUv:tt&&m(_.map.channel),aoMapUv:Ze&&m(_.aoMap.channel),lightMapUv:Ye&&m(_.lightMap.channel),bumpMapUv:mt&&m(_.bumpMap.channel),normalMapUv:gt&&m(_.normalMap.channel),displacementMapUv:St&&m(_.displacementMap.channel),emissiveMapUv:_t&&m(_.emissiveMap.channel),metalnessMapUv:ht&&m(_.metalnessMap.channel),roughnessMapUv:ut&&m(_.roughnessMap.channel),anisotropyMapUv:W&&m(_.anisotropyMap.channel),clearcoatMapUv:$&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&m(_.sheenRoughnessMap.channel),specularMapUv:me&&m(_.specularMap.channel),specularColorMapUv:fe&&m(_.specularColorMap.channel),specularIntensityMapUv:Ae&&m(_.specularIntensityMap.channel),transmissionMapUv:X&&m(_.transmissionMap.channel),thicknessMapUv:ae&&m(_.thicknessMap.channel),alphaMapUv:oe&&m(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||U),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(tt||oe),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Le,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===je,decodeVideoTextureEmissive:_t&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===Yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function g(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(b,_),M(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){const b=d[_.type];let C;if(b){const R=Rn[b];C=Js.clone(R.uniforms)}else C=_.uniforms;return C}function x(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new gS(i,b,_,s),c.push(C),h.set(b,C)),C}function T(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function P(){o.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:E,acquireProgram:x,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:P}}function MS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,S,g,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=m,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=g,M.group=p),e++,M}function l(u,d,m,S,g,p){const M=o(u,d,m,S,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(u,d,m,S,g,p){const M=o(u,d,m,S,g,p);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d,m){t.length>1&&t.sort(u||bS),n.length>1&&n.sort(d||Bh),s.length>1&&s.sort(d||Bh),m&&(t.reverse(),n.reverse(),s.reverse())}function f(){for(let u=e,d=i.length;u<d;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function wS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new kh,i.set(n,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ES(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function TS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let AS=0;function RS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CS(i){const e=new ES,t=TS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Oe,a=new Oe;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,S=0,g=0,p=0,M=0,E=0,x=0,T=0,w=0,P=0;c.sort(RS);for(let b=0,C=c.length;b<C;b++){const R=c[b],N=R.color,k=R.intensity,Y=R.distance;let B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ti?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*k,f+=N.g*k,u+=N.b*k;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],k);P++}else if(R.isDirectionalLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,J=t.get(R);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=V,d++}else if(R.isSpotLight){const V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(k),V.distance=Y,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[S]=V;const H=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[S]=H.matrix,R.castShadow){const J=t.get(R);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=B,x++}S++}else if(R.isRectAreaLight){const V=e.get(R);V.color.copy(N).multiplyScalar(k),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const H=R.shadow,J=t.get(R);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=R.shadow.matrix,E++}n.point[m]=V,m++}else if(R.isHemisphereLight){const V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(k),V.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const _=n.hash;(_.directionalLength!==d||_.pointLength!==m||_.spotLength!==S||_.rectAreaLength!==g||_.hemiLength!==p||_.numDirectionalShadows!==M||_.numPointShadows!==E||_.numSpotShadows!==x||_.numSpotMaps!==T||_.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=S,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,_.directionalLength=d,_.pointLength=m,_.spotLength=S,_.rectAreaLength=g,_.hemiLength=p,_.numDirectionalShadows=M,_.numPointShadows=E,_.numSpotShadows=x,_.numSpotMaps=T,_.numLightProbes=P,n.version=AS++)}function l(c,h){let f=0,u=0,d=0,m=0,S=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const E=c[p];if(E.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(E.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(E.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){const x=n.hemi[S];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),S++}}}return{setup:o,setupView:l,state:n}}function zh(i){const e=new CS(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function PS(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new zh(i),e.set(s,[o])):r>=a.length?(o=new zh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const LS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,DS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],NS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Vh=new Oe,Rs=new L,co=new L;function US(i,e,t){let n=new Zl;const s=new ce,r=new ce,a=new ft,o=new Vg,l=new Hg,c={},h=t.maxTextureSize,f={[oi]:Yt,[Yt]:oi,[qt]:qt},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:LS,fragmentShader:IS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new it;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new We(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let p=this.type;this.render=function(w,P,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Op&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Wr);const b=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(In),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==this.type;k&&P.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(B=>B.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,B=w.length;Y<B;Y++){const V=w[Y],H=V.shadow;if(H===void 0){Ie("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));const ee=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ee,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ls){if(V.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new $t(s.x,s.y,{format:Ti,type:Kt,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new rs(s.x,s.y,gn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=qn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else V.isPointLight?(H.map=new id(s.x),H.map.depthTexture=new rg(s.x,Un)):(H.map=new $t(s.x,s.y),H.map.depthTexture=new rs(s.x,s.y,Un)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=qn,this.type===Wr?(H.map.depthTexture.compareFunction=ee?Gl:Hl,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt);H.camera.updateProjectionMatrix()}const ie=H.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<ie;re++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,re),i.clear();else{re===0&&(i.setRenderTarget(H.map),i.clear());const xe=H.getViewport(re);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),N.viewport(a)}if(V.isPointLight){const xe=H.camera,Le=H.matrix,at=V.distance||xe.far;at!==xe.far&&(xe.far=at,xe.updateProjectionMatrix()),Rs.setFromMatrixPosition(V.matrixWorld),xe.position.copy(Rs),co.copy(xe.position),co.add(DS[re]),xe.up.copy(NS[re]),xe.lookAt(co),xe.updateMatrixWorld(),Le.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Vh.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Vh,xe.coordinateSystem,xe.reversedDepth)}else H.updateMatrices(V);n=H.getFrustum(),x(P,_,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Ls&&M(H,_),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,C,R)};function M(w,P){const _=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $t(s.x,s.y,{format:Ti,type:Kt})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,_,u,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,_,d,S,null)}function E(w,P,_,b){let C=null;const R=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)C=R;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const N=C.uuid,k=P.uuid;let Y=c[N];Y===void 0&&(Y={},c[N]=Y);let B=Y[k];B===void 0&&(B=C.clone(),Y[k]=B,P.addEventListener("dispose",T)),C=B}if(C.visible=P.visible,C.wireframe=P.wireframe,b===Ls?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:f[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=i.properties.get(C);N.light=_}return C}function x(w,P,_,b,C){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ls)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const k=e.update(w),Y=w.material;if(Array.isArray(Y)){const B=k.groups;for(let V=0,H=B.length;V<H;V++){const J=B[V],ee=Y[J.materialIndex];if(ee&&ee.visible){const ie=E(w,ee,b,C);w.onBeforeShadow(i,w,P,_,k,ie,J),i.renderBufferDirect(_,null,k,ie,w,J),w.onAfterShadow(i,w,P,_,k,ie,J)}}}else if(Y.visible){const B=E(w,Y,b,C);w.onBeforeShadow(i,w,P,_,k,B,null),i.renderBufferDirect(_,null,k,B,w,null),w.onAfterShadow(i,w,P,_,k,B,null)}}const N=w.children;for(let k=0,Y=N.length;k<Y;k++)x(N[k],P,_,b,C)}function T(w){w.target.removeEventListener("dispose",T);for(const _ in c){const b=c[_],C=w.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function FS(i,e){function t(){let I=!1;const oe=new ft;let Q=null;const ne=new ft(0,0,0,0);return{setMask:function(pe){Q!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),Q=pe)},setLocked:function(pe){I=pe},setClear:function(pe,te,be,we,vt){vt===!0&&(pe*=we,te*=we,be*=we),oe.set(pe,te,be,we),ne.equals(oe)===!1&&(i.clearColor(pe,te,be,we),ne.copy(oe))},reset:function(){I=!1,Q=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,oe=!1,Q=null,ne=null,pe=null;return{setReversed:function(te){if(oe!==te){const be=e.get("EXT_clip_control");te?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),oe=te;const we=pe;pe=null,this.setClear(we)}},getReversed:function(){return oe},setTest:function(te){te?se(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(te){Q!==te&&!I&&(i.depthMask(te),Q=te)},setFunc:function(te){if(oe&&(te=gm[te]),ne!==te){switch(te){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=te}},setLocked:function(te){I=te},setClear:function(te){pe!==te&&(pe=te,oe&&(te=1-te),i.clearDepth(te))},reset:function(){I=!1,Q=null,ne=null,pe=null,oe=!1}}}function s(){let I=!1,oe=null,Q=null,ne=null,pe=null,te=null,be=null,we=null,vt=null;return{setTest:function(ot){I||(ot?se(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(ot){oe!==ot&&!I&&(i.stencilMask(ot),oe=ot)},setFunc:function(ot,yn,Mn){(Q!==ot||ne!==yn||pe!==Mn)&&(i.stencilFunc(ot,yn,Mn),Q=ot,ne=yn,pe=Mn)},setOp:function(ot,yn,Mn){(te!==ot||be!==yn||we!==Mn)&&(i.stencilOp(ot,yn,Mn),te=ot,be=yn,we=Mn)},setLocked:function(ot){I=ot},setClear:function(ot){vt!==ot&&(i.clearStencil(ot),vt=ot)},reset:function(){I=!1,oe=null,Q=null,ne=null,pe=null,te=null,be=null,we=null,vt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u={},d=new WeakMap,m=[],S=null,g=!1,p=null,M=null,E=null,x=null,T=null,w=null,P=null,_=new Ce(0,0,0),b=0,C=!1,R=null,N=null,k=null,Y=null,B=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ee)[1]),H=J>=1):ee.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),H=J>=2);let ie=null,re={};const xe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),at=new ft().fromArray(xe),qe=new ft().fromArray(Le);function K(I,oe,Q,ne){const pe=new Uint8Array(4),te=i.createTexture();i.bindTexture(I,te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<Q;be++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(oe+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return te}const he={};he[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(is),mt(!1),gt(Ec),se(i.CULL_FACE),Ze(In);function se(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function De(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ne(I,oe){return u[I]!==oe?(i.bindFramebuffer(I,oe),u[I]=oe,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(I,oe){let Q=m,ne=!1;if(I){Q=d.get(oe),Q===void 0&&(Q=[],d.set(oe,Q));const pe=I.textures;if(Q.length!==pe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let te=0,be=pe.length;te<be;te++)Q[te]=i.COLOR_ATTACHMENT0+te;Q.length=pe.length,ne=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Q)}function tt(I){return S!==I?(i.useProgram(I),S=I,!0):!1}const ze={[xi]:i.FUNC_ADD,[kp]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};ze[Vp]=i.MIN,ze[Hp]=i.MAX;const Qe={[Gp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Kp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[jp]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(I,oe,Q,ne,pe,te,be,we,vt,ot){if(I===In){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(se(i.BLEND),g=!0),I!==Bp){if(I!==p||ot!==C){if((M!==xi||T!==xi)&&(i.blendEquation(i.FUNC_ADD),M=xi,T=xi),ot)switch(I){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",I);break}else switch(I){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",I);break}E=null,x=null,w=null,P=null,_.set(0,0,0),b=0,p=I,C=ot}return}pe=pe||oe,te=te||Q,be=be||ne,(oe!==M||pe!==T)&&(i.blendEquationSeparate(ze[oe],ze[pe]),M=oe,T=pe),(Q!==E||ne!==x||te!==w||be!==P)&&(i.blendFuncSeparate(Qe[Q],Qe[ne],Qe[te],Qe[be]),E=Q,x=ne,w=te,P=be),(we.equals(_)===!1||vt!==b)&&(i.blendColor(we.r,we.g,we.b,vt),_.copy(we),b=vt),p=I,C=!1}function Ye(I,oe){I.side===qt?De(i.CULL_FACE):se(i.CULL_FACE);let Q=I.side===Yt;oe&&(Q=!Q),mt(Q),I.blending===es&&I.transparent===!1?Ze(In):Ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ne=I.stencilWrite;o.setTest(ne),ne&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_t(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function gt(I){I!==Up?(se(i.CULL_FACE),I!==N&&(I===Ec?i.cullFace(i.BACK):I===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),N=I}function St(I){I!==k&&(H&&i.lineWidth(I),k=I)}function _t(I,oe,Q){I?(se(i.POLYGON_OFFSET_FILL),(Y!==oe||B!==Q)&&(Y=oe,B=Q,a.getReversed()&&(oe=-oe),i.polygonOffset(oe,Q))):De(i.POLYGON_OFFSET_FILL)}function ht(I){I?se(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ut(I){I===void 0&&(I=i.TEXTURE0+V-1),ie!==I&&(i.activeTexture(I),ie=I)}function U(I,oe,Q){Q===void 0&&(ie===null?Q=i.TEXTURE0+V-1:Q=ie);let ne=re[Q];ne===void 0&&(ne={type:void 0,texture:void 0},re[Q]=ne),(ne.type!==I||ne.texture!==oe)&&(ie!==Q&&(i.activeTexture(Q),ie=Q),i.bindTexture(I,oe||he[I]),ne.type=I,ne.texture=oe)}function Ft(){const I=re[ie];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function v(){try{i.texSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function O(){try{i.texSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function le(){try{i.texStorage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function ue(){try{i.texStorage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function Z(){try{i.texImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function j(){try{i.texImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function de(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function Me(I,oe){f[I]!==oe&&(i.pixelStorei(I,oe),f[I]=oe)}function me(I){at.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),at.copy(I))}function fe(I){qe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),qe.copy(I))}function Ae(I,oe){let Q=c.get(oe);Q===void 0&&(Q=new WeakMap,c.set(oe,Q));let ne=Q.get(I);ne===void 0&&(ne=i.getUniformBlockIndex(oe,I.name),Q.set(I,ne))}function X(I,oe){const ne=c.get(oe).get(I);l.get(oe)!==ne&&(i.uniformBlockBinding(oe,ne,I.__bindingPointIndex),l.set(oe,ne))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ie=null,re={},u={},d=new WeakMap,m=[],S=null,g=!1,p=null,M=null,E=null,x=null,T=null,w=null,P=null,_=new Ce(0,0,0),b=0,C=!1,R=null,N=null,k=null,Y=null,B=null,at.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:De,bindFramebuffer:Ne,drawBuffers:Pe,useProgram:tt,setBlending:Ze,setMaterial:Ye,setFlipSided:mt,setCullFace:gt,setLineWidth:St,setPolygonOffset:_t,setScissorTest:ht,activeTexture:ut,bindTexture:U,unbindTexture:Ft,compressedTexImage2D:Ke,compressedTexImage3D:A,texImage2D:Z,texImage3D:j,pixelStorei:Me,getParameter:de,updateUBOMapping:Ae,uniformBlockBinding:X,texStorage2D:le,texStorage3D:ue,texSubImage2D:v,texSubImage3D:O,compressedTexSubImage2D:W,compressedTexSubImage3D:$,scissor:me,viewport:fe,reset:ae}}function OS(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,f=new Set;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(A,v){return m?new OffscreenCanvas(A,v):ia("canvas")}function g(A,v,O){let W=1;const $=Ke(A);if(($.width>O||$.height>O)&&(W=O/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const le=Math.floor(W*$.width),ue=Math.floor(W*$.height);u===void 0&&(u=S(le,ue));const Z=v?S(le,ue):u;return Z.width=le,Z.height=ue,Z.getContext("2d").drawImage(A,0,0,le,ue),Ie("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+le+"x"+ue+")."),Z}else return"data"in A&&Ie("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function p(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,v,O,W,$,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ue;W&&(ue=e.get("EXT_texture_norm16"),ue||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&ue&&(Z=ue.R16_EXT),O===i.SHORT&&ue&&(Z=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&ue&&(Z=ue.RG16_EXT),O===i.SHORT&&ue&&(Z=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGB16_EXT),O===i.SHORT&&ue&&(Z=ue.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){const j=le?na:Xe.getTransfer($);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=j===je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGBA16_EXT),O===i.SHORT&&ue&&(Z=ue.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function T(A,v){let O;return A?v===null||v===Un||v===Gs?O=i.DEPTH24_STENCIL8:v===gn?O=i.DEPTH32F_STENCIL8:v===Hs&&(O=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Un||v===Gs?O=i.DEPTH_COMPONENT24:v===gn?O=i.DEPTH_COMPONENT32F:v===Hs&&(O=i.DEPTH_COMPONENT16),O}function w(A,v){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nt&&A.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){const v=A.target;v.removeEventListener("dispose",P),b(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function _(A){const v=A.target;v.removeEventListener("dispose",_),R(v)}function b(A){const v=n.get(A);if(v.__webglInit===void 0)return;const O=A.source,W=d.get(O);if(W){const $=W[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(A),Object.keys(W).length===0&&d.delete(O)}n.remove(A)}function C(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const O=A.source,W=d.get(O);delete W[v.__cacheKey],a.memory.textures--}function R(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let $=0;$<v.__webglFramebuffer[W].length;$++)i.deleteFramebuffer(v.__webglFramebuffer[W][$]);else i.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)i.deleteFramebuffer(v.__webglFramebuffer[W]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=A.textures;for(let W=0,$=O.length;W<$;W++){const le=n.get(O[W]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(O[W])}n.remove(A)}let N=0;function k(){N=0}function Y(){return N}function B(A){N=A}function V(){const A=N;return A>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),N+=1,A}function H(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function J(A,v){const O=n.get(A);if(A.isVideoTexture&&U(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){const W=A.image;if(W===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{De(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function ee(A,v){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){De(O,A,v);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ie(A,v){const O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){De(O,A,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function re(A,v){const O=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){Ne(O,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}const xe={[Po]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},Le={[Nt]:i.NEAREST,[sm]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},at={[om]:i.NEVER,[dm]:i.ALWAYS,[lm]:i.LESS,[Hl]:i.LEQUAL,[cm]:i.EQUAL,[Gl]:i.GEQUAL,[hm]:i.GREATER,[um]:i.NOTEQUAL};function qe(A,v){if(v.type===gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vt||v.magFilter===Ca||v.magFilter===ar||v.magFilter===yi||v.minFilter===Vt||v.minFilter===Ca||v.minFilter===ar||v.minFilter===yi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,xe[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,xe[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,xe[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Le[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Le[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,at[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==ar&&v.minFilter!==yi||v.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function K(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P));const W=v.source;let $=d.get(W);$===void 0&&($={},d.set(W,$));const le=H(v);if(le!==A.__cacheKey){$[le]===void 0&&($[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[le].usedTimes++;const ue=$[A.__cacheKey];ue!==void 0&&($[A.__cacheKey].usedTimes--,ue.usedTimes===0&&C(v)),A.__cacheKey=le,A.__webglTexture=$[le].texture}return O}function he(A,v,O){return Math.floor(Math.floor(A/O)/v)}function se(A,v,O,W){const le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,W,v.data);else{le.sort((Me,me)=>Me.start-me.start);let ue=0;for(let Me=1;Me<le.length;Me++){const me=le[ue],fe=le[Me],Ae=me.start+me.count,X=he(fe.start,v.width,4),ae=he(me.start,v.width,4);fe.start<=Ae+1&&X===ae&&he(fe.start+fe.count-1,v.width,4)===X?me.count=Math.max(me.count,fe.start+fe.count-me.start):(++ue,le[ue]=fe)}le.length=ue+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Me=0,me=le.length;Me<me;Me++){const fe=le[Me],Ae=Math.floor(fe.start/4),X=Math.ceil(fe.count/4),ae=Ae%v.width,I=Math.floor(Ae/v.width),oe=X,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,ae,I,oe,Q,O,W,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function De(A,v,O){let W=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=i.TEXTURE_3D);const $=K(A,v),le=v.source;t.bindTexture(W,A.__webglTexture,i.TEXTURE0+O);const ue=n.get(le);if(le.version!==ue.__version||$===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const Q=Xe.getPrimaries(Xe.workingColorSpace),ne=v.colorSpace===ii?null:Xe.getPrimaries(v.colorSpace),pe=v.colorSpace===ii||Q===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let j=g(v.image,!1,s.maxTextureSize);j=Ft(v,j);const de=r.convert(v.format,v.colorSpace),Me=r.convert(v.type);let me=x(v.internalFormat,de,Me,v.normalized,v.colorSpace,v.isVideoTexture);qe(W,v);let fe;const Ae=v.mipmaps,X=v.isVideoTexture!==!0,ae=ue.__version===void 0||$===!0,I=le.dataReady,oe=w(v,j);if(v.isDepthTexture)me=T(v.format===Mi,v.type),ae&&(X?t.texStorage2D(i.TEXTURE_2D,1,me,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,de,Me,null));else if(v.isDataTexture)if(Ae.length>0){X&&ae&&t.texStorage2D(i.TEXTURE_2D,oe,me,Ae[0].width,Ae[0].height);for(let Q=0,ne=Ae.length;Q<ne;Q++)fe=Ae[Q],X?I&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,de,Me,fe.data):t.texImage2D(i.TEXTURE_2D,Q,me,fe.width,fe.height,0,de,Me,fe.data);v.generateMipmaps=!1}else X?(ae&&t.texStorage2D(i.TEXTURE_2D,oe,me,j.width,j.height),I&&se(v,j,de,Me)):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,de,Me,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){X&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,me,Ae[0].width,Ae[0].height,j.depth);for(let Q=0,ne=Ae.length;Q<ne;Q++)if(fe=Ae[Q],v.format!==_n)if(de!==null)if(X){if(I)if(v.layerUpdates.size>0){const pe=vh(fe.width,fe.height,v.format,v.type);for(const te of v.layerUpdates){const be=fe.data.subarray(te*pe/fe.data.BYTES_PER_ELEMENT,(te+1)*pe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,te,fe.width,fe.height,1,de,be)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,fe.width,fe.height,j.depth,de,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,me,fe.width,fe.height,j.depth,0,fe.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,fe.width,fe.height,j.depth,de,Me,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,me,fe.width,fe.height,j.depth,0,de,Me,fe.data)}else{X&&ae&&t.texStorage2D(i.TEXTURE_2D,oe,me,Ae[0].width,Ae[0].height);for(let Q=0,ne=Ae.length;Q<ne;Q++)fe=Ae[Q],v.format!==_n?de!==null?X?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,me,fe.width,fe.height,0,fe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?I&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,de,Me,fe.data):t.texImage2D(i.TEXTURE_2D,Q,me,fe.width,fe.height,0,de,Me,fe.data)}else if(v.isDataArrayTexture)if(X){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,me,j.width,j.height,j.depth),I)if(v.layerUpdates.size>0){const Q=vh(j.width,j.height,v.format,v.type);for(const ne of v.layerUpdates){const pe=j.data.subarray(ne*Q/j.data.BYTES_PER_ELEMENT,(ne+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,j.width,j.height,1,de,Me,pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,Me,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,j.width,j.height,j.depth,0,de,Me,j.data);else if(v.isData3DTexture)X?(ae&&t.texStorage3D(i.TEXTURE_3D,oe,me,j.width,j.height,j.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,Me,j.data)):t.texImage3D(i.TEXTURE_3D,0,me,j.width,j.height,j.depth,0,de,Me,j.data);else if(v.isFramebufferTexture){if(ae)if(X)t.texStorage2D(i.TEXTURE_2D,oe,me,j.width,j.height);else{let Q=j.width,ne=j.height;for(let pe=0;pe<oe;pe++)t.texImage2D(i.TEXTURE_2D,pe,me,Q,ne,0,de,Me,null),Q>>=1,ne>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),j.parentNode!==Q){Q.appendChild(j),f.add(v),Q.onpaint=ne=>{const pe=ne.changedElements;for(const te of f)pe.includes(te.image)&&(te.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const pe=i.RGBA,te=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,te,be,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(X&&ae){const Q=Ke(Ae[0]);t.texStorage2D(i.TEXTURE_2D,oe,me,Q.width,Q.height)}for(let Q=0,ne=Ae.length;Q<ne;Q++)fe=Ae[Q],X?I&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,de,Me,fe):t.texImage2D(i.TEXTURE_2D,Q,me,de,Me,fe);v.generateMipmaps=!1}else if(X){if(ae){const Q=Ke(j);t.texStorage2D(i.TEXTURE_2D,oe,me,Q.width,Q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Me,j)}else t.texImage2D(i.TEXTURE_2D,0,me,de,Me,j);p(v)&&M(W),ue.__version=le.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ne(A,v,O){if(v.image.length!==6)return;const W=K(A,v),$=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const le=n.get($);if($.version!==le.__version||W===!0){t.activeTexture(i.TEXTURE0+O);const ue=Xe.getPrimaries(Xe.workingColorSpace),Z=v.colorSpace===ii?null:Xe.getPrimaries(v.colorSpace),j=v.colorSpace===ii||ue===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const de=v.isCompressedTexture||v.image[0].isCompressedTexture,Me=v.image[0]&&v.image[0].isDataTexture,me=[];for(let te=0;te<6;te++)!de&&!Me?me[te]=g(v.image[te],!0,s.maxCubemapSize):me[te]=Me?v.image[te].image:v.image[te],me[te]=Ft(v,me[te]);const fe=me[0],Ae=r.convert(v.format,v.colorSpace),X=r.convert(v.type),ae=x(v.internalFormat,Ae,X,v.normalized,v.colorSpace),I=v.isVideoTexture!==!0,oe=le.__version===void 0||W===!0,Q=$.dataReady;let ne=w(v,fe);qe(i.TEXTURE_CUBE_MAP,v);let pe;if(de){I&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,ae,fe.width,fe.height);for(let te=0;te<6;te++){pe=me[te].mipmaps;for(let be=0;be<pe.length;be++){const we=pe[be];v.format!==_n?Ae!==null?I?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,ae,we.width,we.height,0,we.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,we.width,we.height,Ae,X,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,ae,we.width,we.height,0,Ae,X,we.data)}}}else{if(pe=v.mipmaps,I&&oe){pe.length>0&&ne++;const te=Ke(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,ae,te.width,te.height)}for(let te=0;te<6;te++)if(Me){I?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me[te].width,me[te].height,Ae,X,me[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,me[te].width,me[te].height,0,Ae,X,me[te].data);for(let be=0;be<pe.length;be++){const vt=pe[be].image[te].image;I?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,vt.width,vt.height,Ae,X,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,ae,vt.width,vt.height,0,Ae,X,vt.data)}}else{I?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae,X,me[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,Ae,X,me[te]);for(let be=0;be<pe.length;be++){const we=pe[be];I?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,Ae,X,we.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,ae,Ae,X,we.image[te])}}}p(v)&&M(i.TEXTURE_CUBE_MAP),le.__version=$.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Pe(A,v,O,W,$,le){const ue=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),j=x(O.internalFormat,ue,Z,O.normalized,O.colorSpace),de=n.get(v),Me=n.get(O);if(Me.__renderTarget=v,!de.__hasExternalTextures){const me=Math.max(1,v.width>>le),fe=Math.max(1,v.height>>le);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,le,j,me,fe,v.depth,0,ue,Z,null):t.texImage2D($,le,j,me,fe,0,ue,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,$,Me.__webglTexture,0,ht(v)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,$,Me.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(A,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const W=v.depthTexture,$=W&&W.isDepthTexture?W.type:null,le=T(v.stencilBuffer,$),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),le,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,A)}else{const W=v.textures;for(let $=0;$<W.length;$++){const le=W[$],ue=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),j=x(le.internalFormat,ue,Z,le.normalized,le.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),j,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(A,v,O){const W=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(v.depthTexture);if($.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W){if($.__webglInit===void 0&&($.__webglInit=!0,v.depthTexture.addEventListener("dispose",P)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),qe(i.TEXTURE_CUBE_MAP,v.depthTexture);const de=r.convert(v.depthTexture.format),Me=r.convert(v.depthTexture.type);let me;v.depthTexture.format===qn?me=i.DEPTH_COMPONENT24:v.depthTexture.format===Mi&&(me=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,me,v.width,v.height,0,de,Me,null)}}else J(v.depthTexture,0);const le=$.__webglTexture,ue=ht(v),Z=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,j=v.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===qn)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,le,0);else if(v.depthTexture.format===Mi)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Z,le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,j,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){const v=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const W=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){const $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=W}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)ze(v.__webglFramebuffer[W],A,W);else{const W=A.texture.mipmaps;W&&W.length>0?ze(v.__webglFramebuffer[0],A,0):ze(v.__webglFramebuffer,A,0)}else if(O){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=i.createRenderbuffer(),tt(v.__webglDepthbuffer[W],A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,le)}}else{const W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),tt(v.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(A,v,O){const W=n.get(A);v!==void 0&&Pe(W.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Qe(A)}function Ye(A){const v=A.texture,O=n.get(A),W=n.get(v);A.addEventListener("dispose",_);const $=A.textures,le=A.isWebGLCubeRenderTarget===!0,ue=$.length>1;if(ue||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=v.version,a.memory.textures++),le){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let j=0;j<v.mipmaps.length;j++)O.__webglFramebuffer[Z][j]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Z=0,j=$.length;Z<j;Z++){const de=n.get($[Z]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){const j=$[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);const de=r.convert(j.format,j.colorSpace),Me=r.convert(j.type),me=x(j.internalFormat,de,Me,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),fe=ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),qe(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps&&v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Pe(O.__webglFramebuffer[Z][j],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Pe(O.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(v)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let Z=0,j=$.length;Z<j;Z++){const de=$[Z],Me=n.get(de);let me=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Me.__webglTexture),qe(me,de),Pe(O.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+Z,me,0),p(de)&&M(me)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,W.__webglTexture),qe(Z,v),v.mipmaps&&v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Pe(O.__webglFramebuffer[j],A,v,i.COLOR_ATTACHMENT0,Z,j);else Pe(O.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Z,0);p(v)&&M(Z),t.unbindTexture()}A.depthBuffer&&Qe(A)}function mt(A){const v=A.textures;for(let O=0,W=v.length;O<W;O++){const $=v[O];if(p($)){const le=E(A),ue=n.get($).__webglTexture;t.bindTexture(le,ue),M(le),t.unbindTexture()}}}const gt=[],St=[];function _t(A){if(A.samples>0){if(ut(A)===!1){const v=A.textures,O=A.width,W=A.height;let $=i.COLOR_BUFFER_BIT;const le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(A),Z=v.length>1;if(Z)for(let de=0;de<v.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const j=A.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<v.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);const Me=n.get(v[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,$,i.NEAREST),l===!0&&(gt.length=0,St.length=0,gt.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.resolveDepthBuffer===!1&&(gt.push(le),St.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,St)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<v.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);const Me=n.get(v[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function ut(A){const v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function U(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ft(A,v){const O=A.colorSpace,W=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==ta&&O!==ii&&(Xe.getTransfer(O)===je?(W!==_n||$!==nn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",O)),v}function Ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=ee,this.setTexture3D=ie,this.setTextureCube=re,this.rebindTextures=Ze,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function BS(i,e){function t(n,s=ii){let r;const a=Xe.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===_n)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===$r)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Do||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===jr||n===Vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===Qo||n===jo||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===al||n===ea||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class VS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ut({vertexShader:kS,fragmentShader:zS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HS extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const S=typeof XRWebGLBinding<"u",g=new VS,p={},M=t.getContextAttributes();let E=null,x=null;const T=[],w=[],P=new ce;let _=null;const b=new cn;b.viewport=new ft;const C=new cn;C.viewport=new ft;const R=[b,C],N=new $g;let k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=T[K];return he===void 0&&(he=new Ua,T[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=T[K];return he===void 0&&(he=new Ua,T[K]=he),he.getGripSpace()},this.getHand=function(K){let he=T[K];return he===void 0&&(he=new Ua,T[K]=he),he.getHandSpace()};function B(K){const he=w.indexOf(K.inputSource);if(he===-1)return;const se=T[he];se!==void 0&&(se.update(K.inputSource,K.frame,c||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",H);for(let K=0;K<T.length;K++){const he=w[K];he!==null&&(w[K]=null,T[K].disconnect(he))}k=null,Y=null,g.reset();for(const K in p)delete p[K];e.setRenderTarget(E),d=null,u=null,f=null,s=null,x=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,De=null,Ne=null;M.depth&&(Ne=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?Mi:qn,De=M.stencil?Gs:Un);const Pe={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new $t(u.textureWidth,u.textureHeight,{format:_n,type:nn,depthTexture:new rs(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new $t(d.framebufferWidth,d.framebufferHeight,{format:_n,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(K){for(let he=0;he<K.removed.length;he++){const se=K.removed[he],De=w.indexOf(se);De>=0&&(w[De]=null,T[De].disconnect(se))}for(let he=0;he<K.added.length;he++){const se=K.added[he];let De=w.indexOf(se);if(De===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=w.length){w.push(se),De=Pe;break}else if(w[Pe]===null){w[Pe]=se,De=Pe;break}if(De===-1)break}const Ne=T[De];Ne&&Ne.connect(se)}}const J=new L,ee=new L;function ie(K,he,se){J.setFromMatrixPosition(he.matrixWorld),ee.setFromMatrixPosition(se.matrixWorld);const De=J.distanceTo(ee),Ne=he.projectionMatrix.elements,Pe=se.projectionMatrix.elements,tt=Ne[14]/(Ne[10]-1),ze=Ne[14]/(Ne[10]+1),Qe=(Ne[9]+1)/Ne[5],Ze=(Ne[9]-1)/Ne[5],Ye=(Ne[8]-1)/Ne[0],mt=(Pe[8]+1)/Pe[0],gt=tt*Ye,St=tt*mt,_t=De/(-Ye+mt),ht=_t*-Ye;if(he.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ht),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ne[10]===-1)K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const ut=tt+_t,U=ze+_t,Ft=gt-ht,Ke=St+(De-ht),A=Qe*ze/U*ut,v=Ze*ze/U*ut;K.projectionMatrix.makePerspective(Ft,Ke,A,v,ut,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,se=K.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(se=g.depthFar)),N.near=C.near=b.near=he,N.far=C.far=b.far=se,(k!==N.near||Y!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,Y=N.far),N.layers.mask=K.layers.mask|6,b.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const De=K.parent,Ne=N.cameras;re(N,De);for(let Pe=0;Pe<Ne.length;Pe++)re(Ne[Pe],De);Ne.length===2?ie(N,b,C):N.projectionMatrix.copy(b.projectionMatrix),xe(K,N,De)};function xe(K,he,se){se===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let Le=null;function at(K,he){if(h=he.getViewerPose(c||a),m=he,h!==null){const se=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let De=!1;se.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let ze=0;ze<se.length;ze++){const Qe=se[ze];let Ze=null;if(d!==null)Ze=d.getViewport(Qe);else{const mt=f.getViewSubImage(u,Qe);Ze=mt.viewport,ze===0&&(e.setRenderTargetTextures(x,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(x))}let Ye=R[ze];Ye===void 0&&(Ye=new cn,Ye.layers.enable(ze),Ye.viewport=new ft,R[ze]=Ye),Ye.matrix.fromArray(Qe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Qe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),ze===0&&(N.matrix.copy(Ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push(Ye)}const Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();const ze=f.getDepthInformation(se[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(Ne&&Ne.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let ze=0;ze<se.length;ze++){const Qe=se[ze].camera;if(Qe){let Ze=p[Qe];Ze||(Ze=new zu,p[Qe]=Ze);const Ye=f.getCameraImage(Qe);Ze.sourceTexture=Ye}}}}for(let se=0;se<T.length;se++){const De=w[se],Ne=T[se];De!==null&&Ne!==void 0&&Ne.update(De,he,c||a)}Le&&Le(K,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}const qe=new td;qe.setAnimationLoop(at),this.setAnimationLoop=function(K){Le=K},this.dispose=function(){}}}const GS=new Oe,ld=new Ue;ld.set(-1,0,0,0,1,0,0,0,1);function WS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ju(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,E,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),E=M.envMap,x=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(GS.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ld),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XS(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,T){const w=T.program;n.uniformBlockBinding(x,w)}function c(x,T){let w=s[x.id];w===void 0&&(g(x),w=h(x),s[x.id]=w,x.addEventListener("dispose",M));const P=T.program;n.updateUBOMapping(x,P);const _=e.render.frame;r[x.id]!==_&&(u(x),r[x.id]=_)}function h(x){const T=f();x.__bindingPointIndex=T;const w=i.createBuffer(),P=x.__size,_=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,w),w}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const T=s[x.id],w=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,b=w.length;_<b;_++){const C=w[_];if(Array.isArray(C))for(let R=0,N=C.length;R<N;R++)d(C[R],_,R,P);else d(C,_,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,T,w,P){if(S(x,T,w,P)===!0){const _=x.__offset,b=x.value;if(Array.isArray(b)){let C=0;for(let R=0;R<b.length;R++){const N=b[R],k=p(N);m(N,x.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function m(x,T,w){typeof x=="number"||typeof x=="boolean"?T[0]=x:x.isMatrix3?(T[0]=x.elements[0],T[1]=x.elements[1],T[2]=x.elements[2],T[3]=0,T[4]=x.elements[3],T[5]=x.elements[4],T[6]=x.elements[5],T[7]=0,T[8]=x.elements[6],T[9]=x.elements[7],T[10]=x.elements[8],T[11]=0):ArrayBuffer.isView(x)?T.set(new x.constructor(x.buffer,x.byteOffset,T.length)):x.toArray(T,w)}function S(x,T,w,P){const _=x.value,b=T+"_"+w;if(P[b]===void 0)return typeof _=="number"||typeof _=="boolean"?P[b]=_:ArrayBuffer.isView(_)?P[b]=_.slice():P[b]=_.clone(),!0;{const C=P[b];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return P[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function g(x){const T=x.uniforms;let w=0;const P=16;for(let b=0,C=T.length;b<C;b++){const R=Array.isArray(T[b])?T[b]:[T[b]];for(let N=0,k=R.length;N<k;N++){const Y=R[N],B=Array.isArray(Y.value)?Y.value:[Y.value];for(let V=0,H=B.length;V<H;V++){const J=B[V],ee=p(J),ie=w%P,re=ie%ee.boundary,xe=ie+re;w+=re,xe!==0&&P-xe<ee.storage&&(w+=P-xe),Y.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=ee.storage}}}const _=w%P;return _>0&&(w+=P-_),x.__size=w,x.__cache={},this}function p(x){const T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=48,T.storage=48):x.isMatrix4?(T.boundary=64,T.storage=64):x.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",x),T}function M(x){const T=x.target;T.removeEventListener("dispose",M);const w=a.indexOf(T.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function E(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}const qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function YS(){return En===null&&(En=new Ou(qS,16,16,Ti,Kt),En.name="DFG_LUT",En.minFilter=Vt,En.magFilter=Vt,En.wrapS=Gn,En.wrapT=Gn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class cd{constructor(e={}){const{canvas:t=pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=nn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const S=d,g=new Set([Vl,zl,kl]),p=new Set([nn,Un,Hs,Gs,Fl,Ol]),M=new Uint32Array(4),E=new Int32Array(4),x=new L;let T=null,w=null;const P=[],_=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let R=!1,N=null,k=null,Y=null,B=null;this._outputColorSpace=Zt;let V=0,H=0,J=null,ee=-1,ie=null;const re=new ft,xe=new ft;let Le=null;const at=new Ce(0);let qe=0,K=t.width,he=t.height,se=1,De=null,Ne=null;const Pe=new ft(0,0,K,he),tt=new ft(0,0,K,he);let ze=!1;const Qe=new Zl;let Ze=!1,Ye=!1;const mt=new Oe,gt=new L,St=new ft,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ut(){return J===null?se:1}let U=n;function Ft(y,F){return t.getContext(y,F)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Al}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",yn,!1),U===null){const F="webgl2";if(U=Ft(F,y),U===null)throw Ft(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(y){throw $e("WebGLRenderer: "+y.message),y}let Ke,A,v,O,W,$,le,ue,Z,j,de,Me,me,fe,Ae,X,ae,I,oe,Q,ne,pe,te;function be(){Ke=new Yv(U),Ke.init(),ne=new BS(U,Ke),A=new kv(U,Ke,e,ne),v=new FS(U,Ke),A.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),k=U.createFramebuffer(),Y=U.createFramebuffer(),B=U.createFramebuffer(),O=new Jv(U),W=new MS,$=new OS(U,Ke,v,W,A,ne,O),le=new qv(C),ue=new e0(U),pe=new Ov(U,ue),Z=new $v(U,ue,O,pe),j=new Qv(U,Z,ue,pe,O),I=new Kv(U,A,$),Ae=new zv(W),de=new yS(C,le,Ke,A,pe,Ae),Me=new WS(C,W),me=new wS,fe=new PS(Ke),ae=new Fv(C,le,v,j,m,l),X=new US(C,j,A),te=new XS(U,O,A,v),oe=new Bv(U,Ke,O),Q=new Zv(U,Ke,O),O.programs=de.programs,C.capabilities=A,C.extensions=Ke,C.properties=W,C.renderLists=me,C.shadowMap=X,C.state=v,C.info=O}be(),S!==nn&&(b=new ex(S,t.width,t.height,o,s,r));const we=new HS(C,U);this.xr=we,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=Ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(y){y!==void 0&&(se=y,this.setSize(K,he,!1))},this.getSize=function(y){return y.set(K,he)},this.setSize=function(y,F,q=!0){if(we.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}K=y,he=F,t.width=Math.floor(y*se),t.height=Math.floor(F*se),q===!0&&(t.style.width=y+"px",t.style.height=F+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(K*se,he*se).floor()},this.setDrawingBufferSize=function(y,F,q){K=y,he=F,se=q,t.width=Math.floor(y*q),t.height=Math.floor(F*q),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(S===nn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,F,q,z){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,F,q,z),v.viewport(re.copy(Pe).multiplyScalar(se).round())},this.getScissor=function(y){return y.copy(tt)},this.setScissor=function(y,F,q,z){y.isVector4?tt.set(y.x,y.y,y.z,y.w):tt.set(y,F,q,z),v.scissor(xe.copy(tt).multiplyScalar(se).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){v.setScissorTest(ze=y)},this.setOpaqueSort=function(y){De=y},this.setTransparentSort=function(y){Ne=y},this.getClearColor=function(y){return y.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,q=!0){let z=0;if(y){let G=!1;if(J!==null){const ve=J.texture.format;G=g.has(ve)}if(G){const ve=J.texture.type,ye=p.has(ve),_e=ae.getClearColor(),Ee=ae.getClearAlpha(),Te=_e.r,Fe=_e.g,Ve=_e.b;ye?(M[0]=Te,M[1]=Fe,M[2]=Ve,M[3]=Ee,U.clearBufferuiv(U.COLOR,0,M)):(E[0]=Te,E[1]=Fe,E[2]=Ve,E[3]=Ee,U.clearBufferiv(U.COLOR,0,E))}else z|=U.COLOR_BUFFER_BIT}F&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",yn,!1),ae.dispose(),me.dispose(),fe.dispose(),W.dispose(),le.dispose(),j.dispose(),pe.dispose(),te.dispose(),de.dispose(),we.dispose(),we.removeEventListener("sessionstart",lc),we.removeEventListener("sessionend",cc),fi.stop()};function vt(y){y.preventDefault(),sa("WebGLRenderer: Context Lost."),R=!0}function ot(){sa("WebGLRenderer: Context Restored."),R=!1;const y=O.autoReset,F=X.enabled,q=X.autoUpdate,z=X.needsUpdate,G=X.type;be(),O.autoReset=y,X.enabled=F,X.autoUpdate=q,X.needsUpdate=z,X.type=G}function yn(y){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Mn(y){const F=y.target;F.removeEventListener("dispose",Mn),Ad(F)}function Ad(y){Rd(y),W.remove(y)}function Rd(y){const F=W.get(y).programs;F!==void 0&&(F.forEach(function(q){de.releaseProgram(q)}),y.isShaderMaterial&&de.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,q,z,G,ve){F===null&&(F=_t);const ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=Ld(y,F,q,z,G);v.setMaterial(z,ye);let Ee=q.index,Te=1;if(z.wireframe===!0){if(Ee=Z.getWireframeAttribute(q),Ee===void 0)return;Te=2}const Fe=q.drawRange,Ve=q.attributes.position;let Re=Fe.start*Te,nt=(Fe.start+Fe.count)*Te;ve!==null&&(Re=Math.max(Re,ve.start*Te),nt=Math.min(nt,(ve.start+ve.count)*Te)),Ee!==null?(Re=Math.max(Re,0),nt=Math.min(nt,Ee.count)):Ve!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,Ve.count));const yt=nt-Re;if(yt<0||yt===1/0)return;pe.setup(G,z,_e,q,Ee);let xt,st=oe;if(Ee!==null&&(xt=ue.get(Ee),st=Q,st.setIndex(xt)),G.isMesh)z.wireframe===!0?(v.setLineWidth(z.wireframeLinewidth*ut()),st.setMode(U.LINES)):st.setMode(U.TRIANGLES);else if(G.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),v.setLineWidth(Ot*ut()),G.isLineSegments?st.setMode(U.LINES):G.isLineLoop?st.setMode(U.LINE_LOOP):st.setMode(U.LINE_STRIP)}else G.isPoints?st.setMode(U.POINTS):G.isSprite&&st.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))st.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,Se=G._multiDrawCounts,Qt=G._multiDrawCount,Je=Ee?ue.get(Ee).bytesPerElement:1,an=W.get(z).currentProgram.getUniforms();for(let bn=0;bn<Qt;bn++)an.setValue(U,"_gl_DrawID",bn),st.render(Ot[bn]/Je,Se[bn])}else if(G.isInstancedMesh)st.renderInstances(Re,yt,G.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Ot);st.renderInstances(Re,yt,Se)}else st.render(Re,yt)};function oc(y,F,q){y.transparent===!0&&y.side===qt&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,rr(y,F,q),y.side=oi,y.needsUpdate=!0,rr(y,F,q),y.side=qt):rr(y,F,q)}this.compile=function(y,F,q=null){q===null&&(q=y),w=fe.get(q),w.init(F),_.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),y!==q&&y.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights();const z=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ve=G.material;if(ve)if(Array.isArray(ve))for(let ye=0;ye<ve.length;ye++){const _e=ve[ye];oc(_e,q,G),z.add(_e)}else oc(ve,q,G),z.add(ve)}),w=_.pop(),z},this.compileAsync=function(y,F,q=null){const z=this.compile(y,F,q);return new Promise(G=>{function ve(){if(z.forEach(function(ye){W.get(ye).currentProgram.isReady()&&z.delete(ye)}),z.size===0){G(y);return}setTimeout(ve,10)}Ke.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Sa=null;function Cd(y){Sa&&Sa(y)}function lc(){fi.stop()}function cc(){fi.start()}const fi=new td;fi.setAnimationLoop(Cd),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(y){Sa=y,we.setAnimationLoop(y),y===null?fi.stop():fi.start()},we.addEventListener("sessionstart",lc),we.addEventListener("sessionend",cc),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(y,F);const q=we.enabled===!0&&we.isPresenting===!0,z=b!==null&&(J===null||q)&&b.begin(C,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(F),F=we.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,J),w=fe.get(y,_.length),w.init(F),w.state.textureUnits=$.getTextureUnits(),_.push(w),mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Qe.setFromProjectionMatrix(mt,Cn,F.reversedDepth),Ye=this.localClippingEnabled,Ze=Ae.init(this.clippingPlanes,Ye),T=me.get(y,P.length),T.init(),P.push(T),we.enabled===!0&&we.isPresenting===!0){const ye=C.xr.getDepthSensingMesh();ye!==null&&ya(ye,F,-1/0,C.sortObjects)}ya(y,F,0,C.sortObjects),T.finish(),C.sortObjects===!0&&T.sort(De,Ne,F.reversedDepth),ht=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ht&&ae.addToRenderList(T,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ze===!0&&Ae.beginShadows();const G=w.state.shadowsArray;if(X.render(G,y,F),Ze===!0&&Ae.endShadows(),(z&&b.hasRenderPass())===!1){const ye=T.opaque,_e=T.transmissive;if(w.setupLights(),F.isArrayCamera){const Ee=F.cameras;if(_e.length>0)for(let Te=0,Fe=Ee.length;Te<Fe;Te++){const Ve=Ee[Te];uc(ye,_e,y,Ve)}ht&&ae.render(y);for(let Te=0,Fe=Ee.length;Te<Fe;Te++){const Ve=Ee[Te];hc(T,y,Ve,Ve.viewport)}}else _e.length>0&&uc(ye,_e,y,F),ht&&ae.render(y),hc(T,y,F)}J!==null&&H===0&&($.updateMultisampleRenderTarget(J),$.updateRenderTargetMipmap(J)),z&&b.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),pe.resetDefaultState(),ee=-1,ie=null,_.pop(),_.length>0?(w=_[_.length-1],$.setTextureUnits(w.state.textureUnits),Ze===!0&&Ae.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,P.pop(),P.length>0?T=P[P.length-1]:T=null,N!==null&&N.renderEnd()};function ya(y,F,q,z){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)w.pushLightProbeGrid(y);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Qe.intersectsSprite(y)){z&&St.setFromMatrixPosition(y.matrixWorld).applyMatrix4(mt);const ye=j.update(y),_e=y.material;_e.visible&&T.push(y,ye,_e,q,St.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Qe.intersectsObject(y))){const ye=j.update(y),_e=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),St.copy(y.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),St.copy(ye.boundingSphere.center)),St.applyMatrix4(y.matrixWorld).applyMatrix4(mt)),Array.isArray(_e)){const Ee=ye.groups;for(let Te=0,Fe=Ee.length;Te<Fe;Te++){const Ve=Ee[Te],Re=_e[Ve.materialIndex];Re&&Re.visible&&T.push(y,ye,Re,q,St.z,Ve)}}else _e.visible&&T.push(y,ye,_e,q,St.z,null)}}const ve=y.children;for(let ye=0,_e=ve.length;ye<_e;ye++)ya(ve[ye],F,q,z)}function hc(y,F,q,z){const{opaque:G,transmissive:ve,transparent:ye}=y;w.setupLightsView(q),Ze===!0&&Ae.setGlobalState(C.clippingPlanes,q),z&&v.viewport(re.copy(z)),G.length>0&&sr(G,F,q),ve.length>0&&sr(ve,F,q),ye.length>0&&sr(ye,F,q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function uc(y,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const Re=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new $t(1,1,{generateMipmaps:!0,type:Re?Kt:nn,minFilter:yi,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const ve=w.state.transmissionRenderTarget[z.id],ye=z.viewport||re;ve.setSize(ye.z*C.transmissionResolutionScale,ye.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(at),qe=C.getClearAlpha(),qe<1&&C.setClearColor(16777215,.5),C.clear(),ht&&ae.render(q);const Fe=C.toneMapping;C.toneMapping=Dn;const Ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),Ze===!0&&Ae.setGlobalState(C.clippingPlanes,z),sr(y,q,z),$.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,yt=F.length;nt<yt;nt++){const xt=F[nt],{object:st,geometry:Ot,material:Se,group:Qt}=xt;if(Se.side===qt&&st.layers.test(z.layers)){const Je=Se.side;Se.side=Yt,Se.needsUpdate=!0,dc(st,q,z,Ot,Se,Qt),Se.side=Je,Se.needsUpdate=!0,Re=!0}}Re===!0&&($.updateMultisampleRenderTarget(ve),$.updateRenderTargetMipmap(ve))}C.setRenderTarget(_e,Ee,Te),C.setClearColor(at,qe),Ve!==void 0&&(z.viewport=Ve),C.toneMapping=Fe}function sr(y,F,q){const z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ve=y.length;G<ve;G++){const ye=y[G],{object:_e,geometry:Ee,group:Te}=ye;let Fe=ye.material;Fe.allowOverride===!0&&z!==null&&(Fe=z),_e.layers.test(q.layers)&&dc(_e,F,q,Ee,Fe,Te)}}function dc(y,F,q,z,G,ve){y.onBeforeRender(C,F,q,z,G,ve),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,F,q,z,y,ve),G.transparent===!0&&G.side===qt&&G.forceSinglePass===!1?(G.side=Yt,G.needsUpdate=!0,C.renderBufferDirect(q,F,z,G,y,ve),G.side=oi,G.needsUpdate=!0,C.renderBufferDirect(q,F,z,G,y,ve),G.side=qt):C.renderBufferDirect(q,F,z,G,y,ve),y.onAfterRender(C,F,q,z,G,ve)}function rr(y,F,q){F.isScene!==!0&&(F=_t);const z=W.get(y),G=w.state.lights,ve=w.state.shadowsArray,ye=G.state.version,_e=de.getParameters(y,G.state,ve,F,q,w.state.lightProbeGridArray),Ee=de.getProgramCacheKey(_e);let Te=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;const Fe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=le.get(y.envMap||z.environment,Fe),z.envMapRotation=z.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Te===void 0&&(y.addEventListener("dispose",Mn),Te=new Map,z.programs=Te);let Ve=Te.get(Ee);if(Ve!==void 0){if(z.currentProgram===Ve&&z.lightsStateVersion===ye)return pc(y,_e),Ve}else _e.uniforms=de.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,q,_e),y.onBeforeCompile(_e,C),Ve=de.acquireProgram(_e,Ee),Te.set(Ee,Ve),z.uniforms=_e.uniforms;const Re=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=Ae.uniform),pc(y,_e),z.needsLights=Dd(y),z.lightsStateVersion=ye,z.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=Ve,z.uniformsList=null,Ve}function fc(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=Zr.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function pc(y,F){const q=W.get(y);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Pd(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;x.setFromMatrixPosition(F.matrixWorld);for(let q=0,z=y.length;q<z;q++){const G=y[q];if(G.texture!==null&&G.boundingBox.containsPoint(x))return G}return null}function Ld(y,F,q,z,G){F.isScene!==!0&&(F=_t),$.resetTextureUnits();const ve=F.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,_e=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Xe.workingColorSpace,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Te=le.get(z.envMap||ye,Ee),Fe=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,yt=!!q.morphAttributes.color;let xt=Dn;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(xt=C.toneMapping);const st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ot=st!==void 0?st.length:0,Se=W.get(z),Qt=w.state.lights;if(Ze===!0&&(Ye===!0||y!==ie)){const lt=y===ie&&z.id===ee;Ae.setState(z,y,lt)}let Je=!1;z.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==Qt.state.version||Se.outputColorSpace!==_e||G.isBatchedMesh&&Se.batching===!1||!G.isBatchedMesh&&Se.batching===!0||G.isBatchedMesh&&Se.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Se.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Se.instancing===!1||!G.isInstancedMesh&&Se.instancing===!0||G.isSkinnedMesh&&Se.skinning===!1||!G.isSkinnedMesh&&Se.skinning===!0||G.isInstancedMesh&&Se.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Se.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Se.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Se.instancingMorph===!1&&G.morphTexture!==null||Se.envMap!==Te||z.fog===!0&&Se.fog!==ve||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Ae.numPlanes||Se.numIntersection!==Ae.numIntersection)||Se.vertexAlphas!==Fe||Se.vertexTangents!==Ve||Se.morphTargets!==Re||Se.morphNormals!==nt||Se.morphColors!==yt||Se.toneMapping!==xt||Se.morphTargetsCount!==Ot||!!Se.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Je=!0):(Je=!0,Se.__version=z.version);let an=Se.currentProgram;Je===!0&&(an=rr(z,F,G),N&&z.isNodeMaterial&&N.onUpdateProgram(z,an,Se));let bn=!1,$n=!1,Ii=!1;const rt=an.getUniforms(),Mt=Se.uniforms;if(v.useProgram(an.program)&&(bn=!0,$n=!0,Ii=!0),z.id!==ee&&(ee=z.id,$n=!0),Se.needsLights){const lt=Pd(w.state.lightProbeGridArray,G);Se.lightProbeGrid!==lt&&(Se.lightProbeGrid=lt,$n=!0)}if(bn||ie!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rt.setValue(U,"projectionMatrix",y.projectionMatrix),rt.setValue(U,"viewMatrix",y.matrixWorldInverse);const Jn=rt.map.cameraPosition;Jn!==void 0&&Jn.setValue(U,gt.setFromMatrixPosition(y.matrixWorld)),A.logarithmicDepthBuffer&&rt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&rt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,$n=!0,Ii=!0)}if(Se.needsLights&&(Qt.state.directionalShadowMap.length>0&&rt.setValue(U,"directionalShadowMap",Qt.state.directionalShadowMap,$),Qt.state.spotShadowMap.length>0&&rt.setValue(U,"spotShadowMap",Qt.state.spotShadowMap,$),Qt.state.pointShadowMap.length>0&&rt.setValue(U,"pointShadowMap",Qt.state.pointShadowMap,$)),G.isSkinnedMesh){rt.setOptional(U,G,"bindMatrix"),rt.setOptional(U,G,"bindMatrixInverse");const lt=G.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),rt.setValue(U,"boneTexture",lt.boneTexture,$))}G.isBatchedMesh&&(rt.setOptional(U,G,"batchingTexture"),rt.setValue(U,"batchingTexture",G._matricesTexture,$),rt.setOptional(U,G,"batchingIdTexture"),rt.setValue(U,"batchingIdTexture",G._indirectTexture,$),rt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(U,"batchingColorTexture",G._colorsTexture,$));const Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&I.update(G,q,an),($n||Se.receiveShadow!==G.receiveShadow)&&(Se.receiveShadow=G.receiveShadow,rt.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Mt.envMapIntensity.value=F.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=YS()),$n){if(rt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Se.needsLights&&Id(Mt,Ii),ve&&z.fog===!0&&Me.refreshFogUniforms(Mt,ve),Me.refreshMaterialUniforms(Mt,z,se,he,w.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.lightProbeGrid){const lt=Se.lightProbeGrid;Mt.probesSH.value=lt.texture,Mt.probesMin.value.copy(lt.boundingBox.min),Mt.probesMax.value.copy(lt.boundingBox.max),Mt.probesResolution.value.copy(lt.resolution)}Zr.upload(U,fc(Se),Mt,$)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zr.upload(U,fc(Se),Mt,$),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&rt.setValue(U,"center",G.center),rt.setValue(U,"modelViewMatrix",G.modelViewMatrix),rt.setValue(U,"normalMatrix",G.normalMatrix),rt.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const lt=z.uniformsGroups;for(let Jn=0,Di=lt.length;Jn<Di;Jn++){const mc=lt[Jn];te.update(mc,an),te.bind(mc,an)}}return an}function Id(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Dd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,F,q){const z=W.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),W.get(y.texture).__webglTexture=F,W.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const q=W.get(y);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,q=0){J=y,V=F,H=q;let z=null,G=!1,ve=!1;if(y){const _e=W.get(y);if(_e.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(U.FRAMEBUFFER,_e.__webglFramebuffer),re.copy(y.viewport),xe.copy(y.scissor),Le=y.scissorTest,v.viewport(re),v.scissor(xe),v.setScissorTest(Le),ee=-1;return}else if(_e.__webglFramebuffer===void 0)$.setupRenderTarget(y);else if(_e.__hasExternalTextures)$.rebindTextures(y,W.get(y.texture).__webglTexture,W.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Fe=y.depthTexture;if(_e.__boundDepthTexture!==Fe){if(Fe!==null&&W.has(Fe)&&(y.width!==Fe.image.width||y.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(y)}}const Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const Te=W.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Te[F])?z=Te[F][q]:z=Te[F],G=!0):y.samples>0&&$.useMultisampledRTT(y)===!1?z=W.get(y).__webglMultisampledFramebuffer:Array.isArray(Te)?z=Te[q]:z=Te,re.copy(y.viewport),xe.copy(y.scissor),Le=y.scissorTest}else re.copy(Pe).multiplyScalar(se).floor(),xe.copy(tt).multiplyScalar(se).floor(),Le=ze;if(q!==0&&(z=k),v.bindFramebuffer(U.FRAMEBUFFER,z)&&v.drawBuffers(y,z),v.viewport(re),v.scissor(xe),v.setScissorTest(Le),G){const _e=W.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,q)}else if(ve){const _e=F;for(let Ee=0;Ee<y.textures.length;Ee++){const Te=W.get(y.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,Te.__webglTexture,q,_e)}}else if(y!==null&&q!==0){const _e=W.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,q)}ee=-1},this.readRenderTargetPixels=function(y,F,q,z,G,ve,ye,_e=0){if(!(y&&y.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){v.bindFramebuffer(U.FRAMEBUFFER,Ee);try{const Te=y.textures[_e],Fe=Te.format,Ve=Te.type;if(y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),!A.textureFormatReadable(Fe)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(Ve)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-z&&q>=0&&q<=y.height-G&&U.readPixels(F,q,z,G,ne.convert(Fe),ne.convert(Ve),ve)}finally{const Te=J!==null?W.get(J).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,F,q,z,G,ve,ye,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=W.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(F>=0&&F<=y.width-z&&q>=0&&q<=y.height-G){v.bindFramebuffer(U.FRAMEBUFFER,Ee);const Te=y.textures[_e],Fe=Te.format,Ve=Te.type;if(y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),!A.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(F,q,z,G,ne.convert(Fe),ne.convert(Ve),0);const nt=J!==null?W.get(J).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,nt);const yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mm(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.deleteBuffer(Re),U.deleteSync(yt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,q=0){const z=Math.pow(2,-q),G=Math.floor(y.image.width*z),ve=Math.floor(y.image.height*z),ye=F!==null?F.x:0,_e=F!==null?F.y:0;$.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ye,_e,G,ve),v.unbindTexture()},this.copyTextureToTexture=function(y,F,q=null,z=null,G=0,ve=0){let ye,_e,Ee,Te,Fe,Ve,Re,nt,yt;const xt=y.isCompressedTexture?y.mipmaps[ve]:y.image;if(q!==null)ye=q.max.x-q.min.x,_e=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Te=q.min.x,Fe=q.min.y,Ve=q.isBox3?q.min.z:0;else{const Mt=Math.pow(2,-G);ye=Math.floor(xt.width*Mt),_e=Math.floor(xt.height*Mt),y.isDataArrayTexture?Ee=xt.depth:y.isData3DTexture?Ee=Math.floor(xt.depth*Mt):Ee=1,Te=0,Fe=0,Ve=0}z!==null?(Re=z.x,nt=z.y,yt=z.z):(Re=0,nt=0,yt=0);const st=ne.convert(F.format),Ot=ne.convert(F.type);let Se;F.isData3DTexture?($.setTexture3D(F,0),Se=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($.setTexture2DArray(F,0),Se=U.TEXTURE_2D_ARRAY):($.setTexture2D(F,0),Se=U.TEXTURE_2D),v.activeTexture(U.TEXTURE0),v.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),v.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),v.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const Qt=v.getParameter(U.UNPACK_ROW_LENGTH),Je=v.getParameter(U.UNPACK_IMAGE_HEIGHT),an=v.getParameter(U.UNPACK_SKIP_PIXELS),bn=v.getParameter(U.UNPACK_SKIP_ROWS),$n=v.getParameter(U.UNPACK_SKIP_IMAGES);v.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),v.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),v.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),v.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);const Ii=y.isDataArrayTexture||y.isData3DTexture,rt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const Mt=W.get(y),Zn=W.get(F),lt=W.get(Mt.__renderTarget),Jn=W.get(Zn.__renderTarget);v.bindFramebuffer(U.READ_FRAMEBUFFER,lt.__webglFramebuffer),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Di=0;Di<Ee;Di++)Ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.get(y).__webglTexture,G,Ve+Di),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.get(F).__webglTexture,ve,yt+Di)),U.blitFramebuffer(Te,Fe,ye,_e,Re,nt,ye,_e,U.DEPTH_BUFFER_BIT,U.NEAREST);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||W.has(y)){const Mt=W.get(y),Zn=W.get(F);v.bindFramebuffer(U.READ_FRAMEBUFFER,Y),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let lt=0;lt<Ee;lt++)Ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,G,Ve+lt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,G),rt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zn.__webglTexture,ve,yt+lt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zn.__webglTexture,ve),G!==0?U.blitFramebuffer(Te,Fe,ye,_e,Re,nt,ye,_e,U.COLOR_BUFFER_BIT,U.NEAREST):rt?U.copyTexSubImage3D(Se,ve,Re,nt,yt+lt,Te,Fe,ye,_e):U.copyTexSubImage2D(Se,ve,Re,nt,Te,Fe,ye,_e);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else rt?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Se,ve,Re,nt,yt,ye,_e,Ee,st,Ot,xt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Se,ve,Re,nt,yt,ye,_e,Ee,st,xt.data):U.texSubImage3D(Se,ve,Re,nt,yt,ye,_e,Ee,st,Ot,xt):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,Re,nt,ye,_e,st,Ot,xt.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,Re,nt,xt.width,xt.height,st,xt.data):U.texSubImage2D(U.TEXTURE_2D,ve,Re,nt,ye,_e,st,Ot,xt);v.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je),v.pixelStorei(U.UNPACK_SKIP_PIXELS,an),v.pixelStorei(U.UNPACK_SKIP_ROWS,bn),v.pixelStorei(U.UNPACK_SKIP_IMAGES,$n),ve===0&&F.generateMipmaps&&U.generateMipmap(Se),v.unbindTexture()},this.initRenderTarget=function(y){W.get(y).__webglFramebuffer===void 0&&$.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?$.setTextureCube(y,0):y.isData3DTexture?$.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?$.setTexture2DArray(y,0):$.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){V=0,H=0,J=null,v.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}function $S(i){let e=i>>>0;return e^=e<<13,e^=e>>>17,e^=e<<5,e>>>=0,{value:e/4294967296,state:e||1831565813}}function ZS(i){const e=[...si];let t=i||1831565813;for(let n=e.length-1;n>0;n-=1){const s=$S(t);t=s.state;const r=Math.floor(s.value*(n+1)),a=e[n];e[n]=e[r],e[r]=a}return{pieces:e,rngState:t}}function gl(i,e,t){const n=[...i];let s=e,r=t;for(;n.length<4;){const a=ZS(s);n.push(...a.pieces),s=a.rngState,r+=1}return{rngState:s,remaining:n,next:n.slice(0,3),bagsGenerated:r}}function hd(i){if(!Number.isInteger(i))throw new Error("Bag seed must be an integer");return gl([],i>>>0,0)}function ic(i){const e=gl(i.remaining,i.rngState,i.bagsGenerated),t=e.remaining[0];if(!t)throw new Error("7-bag unexpectedly empty");return{piece:t,state:gl(e.remaining.slice(1),e.rngState,e.bagsGenerated)}}const hs=10,Ks=22,JS=2,KS=30,ud=8,QS=Object.freeze([Object.freeze({x:0,y:0}),Object.freeze({x:-1,y:0}),Object.freeze({x:1,y:0}),Object.freeze({x:-2,y:0}),Object.freeze({x:2,y:0}),Object.freeze({x:0,y:-1})]);function ca(i){const e=ln(i,0);return{kind:i,rotation:0,x:Math.floor((hs-e.width)/2),y:0}}function dd(i){return new Set(i.map(e=>`${e.x},${e.y}`))}function ha(i){return ln(i.kind,i.rotation).cells.map(e=>({x:i.x+e.x,y:i.y+e.y,value:i.kind}))}function Yn(i,e){const t=dd(i);return ha(e).every(n=>n.x>=0&&n.x<hs&&n.y>=0&&n.y<Ks&&!t.has(`${n.x},${n.y}`))}function Qs(i){return!Yn(i.cells,{...i.active,y:i.active.y+1})}function jS(i){const e=new Map;for(const s of i)e.set(s.y,(e.get(s.y)??0)+1);const t=[...e].filter(([,s])=>s===hs).map(([s])=>s).sort((s,r)=>s-r);if(t.length===0)return{cells:i,rows:0};const n=new Set(t);return{cells:i.filter(s=>!n.has(s.y)).map(s=>({...s,y:s.y+t.filter(r=>r>s.y).length})).sort((s,r)=>s.y-r.y||s.x-r.x),rows:t.length}}function fd(i,e){const t=[...i.cells,...ha(i.active)],n=jS(t),s=n.cells.some(l=>l.y<JS),r=ic(i.bag),a=ca(r.piece),o=s||!Yn(n.cells,a);return e.push({type:"piece-locked",piece:i.active.kind,clearedRows:n.rows}),o&&e.push({type:"top-out"}),{...i,cells:n.cells,active:a,bag:r.state,next:r.state.next,holdUsed:!1,groundedSinceTick:null,lockExtensions:0,fixedCount:i.fixedCount+1,combo:n.rows>0?i.combo+1:0,lost:o,lastLock:{clearedRows:n.rows,topOut:o},events:e}}function Hh(i){const e=hd(i),t=ic(e);return{tick:0,cells:[],active:ca(t.piece),bag:t.state,next:t.state.next,hold:null,holdUsed:!1,groundedSinceTick:null,lockExtensions:0,gravityEveryTicks:60,fixedCount:0,combo:0,lost:!1,lastLock:null,events:[]}}function xa(i,e,t){return t.push({type:"input-rejected",action:e}),{...i,events:t}}function Gh(i,e,t,n){const s={...i.active,x:i.active.x+e};if(!Yn(i.cells,s))return xa(i,n,t);const r=Qs(i);let a=i.groundedSinceTick,o=i.lockExtensions;const l={...i,active:s};return r&&o<ud&&(o+=1,a=i.tick),Qs(l)||(a=null),{...l,groundedSinceTick:a,lockExtensions:o,events:t}}function Wh(i,e,t,n){const s=(i.active.rotation+e+4)%4,r=Qs(i);for(const a of QS){const o={...i.active,rotation:s,x:i.active.x+a.x,y:i.active.y+a.y};if(!Yn(i.cells,o))continue;let l=i.groundedSinceTick,c=i.lockExtensions;const h={...i,active:o};return r&&c<ud&&(c+=1,l=i.tick),Qs(h)||(l=null),{...h,groundedSinceTick:l,lockExtensions:c,events:t}}return xa(i,n,t)}function ey(i,e){if(i.holdUsed)return xa(i,"hold",e);const t=i.active.kind;let n,s=i.bag;if(i.hold===null){const a=ic(s);n=ca(a.piece),s=a.state}else n=ca(i.hold);const r=!Yn(i.cells,n);return e.push({type:"piece-held",piece:t}),r&&e.push({type:"top-out"}),{...i,active:n,bag:s,next:s.next,hold:t,holdUsed:!0,groundedSinceTick:null,lockExtensions:0,lost:r,events:e}}function ty(i,e,t){if(e==="left")return Gh(i,-1,t,e);if(e==="right")return Gh(i,1,t,e);if(e==="rotate-cw")return Wh(i,1,t,e);if(e==="rotate-ccw")return Wh(i,-1,t,e);if(e==="hold")return ey(i,t);if(e==="soft-drop"){const n={...i.active,y:i.active.y+1};return Yn(i.cells,n)?{...i,active:n,groundedSinceTick:null,events:t}:{...i,groundedSinceTick:i.groundedSinceTick??i.tick,events:t}}if(e==="hard-drop"){let n=i.active;for(;Yn(i.cells,{...n,y:n.y+1});)n={...n,y:n.y+1};return fd({...i,active:n},t)}return xa(i,e,t)}function js(i,e){if(i.lost)return{state:{...i,events:[],lastLock:null}};const t=i.tick+1,n=[];let s={...i,tick:t,events:n,lastLock:null};for(const r of e){if(s.lastLock||s.lost)break;s=ty(s,r,n)}if(!s.lastLock&&!s.lost&&t%s.gravityEveryTicks===0){const r={...s.active,y:s.active.y+1};Yn(s.cells,r)&&(s={...s,active:r,groundedSinceTick:null})}if(!s.lastLock&&!s.lost)if(Qs(s)){const r=s.groundedSinceTick??t;s={...s,groundedSinceTick:r},t-r>=KS&&(s=fd(s,n))}else s.groundedSinceTick!==null&&(s={...s,groundedSinceTick:null});return{state:{...s,events:n}}}function ny(i,e,t){if(!Number.isInteger(e)||e<0||e>6)throw new Error("garbage rows must be 0..6");if(!Number.isInteger(t)||t<0||t>=hs)throw new Error("garbage hole must be 0..9");let n=[...i.cells],s=!1;for(let o=0;o<e;o+=1){n=n.map(l=>({...l,y:l.y-1})),n.some(l=>l.y<0)&&(s=!0),n=n.filter(l=>l.y>=0);for(let l=0;l<hs;l+=1)l!==t&&n.push({x:l,y:Ks-1,value:"G"})}const r=i.lost||s||!Yn(n,i.active),a=[...i.events,{type:"garbage-applied",rows:e,hole:t}];return r&&!i.lost&&a.push({type:"top-out"}),{...i,cells:n,lost:r,events:a}}function us(i){return i.cells.length===0?0:Ks-Math.min(...i.cells.map(e=>e.y))}function _l(i){const e=dd(i.cells);let t=0;for(let n=0;n<hs;n+=1){const s=i.cells.filter(r=>r.x===n).reduce((r,a)=>Math.min(r,a.y),Ks);for(let r=s;r<Ks;r+=1)e.has(`${n},${r}`)||(t+=1)}return t}const pd=["slow","transform","laser","shield","hold-extension"];function iy(i=[],e=0){if(i.length>2||new Set(i).size!==i.length||i.some(t=>!pd.includes(t)))throw new Error("Inventory must contain at most two distinct items");if(!Number.isInteger(e)||e<0||e>5)throw new Error("skillPoints must be 0..5");return{inventory:[...i],skillPoints:e,slowUntilTick:0,roadExtraHold:null,bossExtraHold:null}}function sy(i,e){return{...i,slowUntilTick:e+300}}function ry(i,e){return e<i.slowUntilTick?.5:1}function ay(i,e){if(!Number.isInteger(e)||e<0)throw new Error("meter must be a non-negative integer");const t=Math.min(Math.floor(e/20),5-i.skillPoints);return{runtime:{...i,skillPoints:i.skillPoints+t},meter:e-t*20}}function md(i,e){const t=i.inventory.indexOf(e);return t<0?null:{...i,inventory:i.inventory.filter((n,s)=>s!==t)}}function Xh(i,e){const t=md(i,e);return t?{runtime:t,used:!0}:{runtime:i,used:!1}}function oy(i,e){if(i.skillPoints<=0)return{runtime:i,used:!1};const t=md(i,e);return t?{runtime:{...t,skillPoints:i.skillPoints-1},used:!0}:{runtime:i,used:!1}}function ly(i,e){if(!Number.isInteger(e)||e<0||e>=10)throw new Error("column must be 0..9");return{...i,cells:i.cells.filter(t=>t.x!==e)}}function cy(i){let e=2166136261;for(let t=0;t<i.length;t+=1)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e.toString(16).padStart(8,"0")}function hy(i){return{tick:i.tick,cells:i.cells.map(e=>`${e.x},${e.y},${e.value}`).sort(),active:i.active,bag:i.bag.remaining,rngState:i.bag.rngState,hold:i.hold,holdUsed:i.holdUsed,groundedSinceTick:i.groundedSinceTick,lockExtensions:i.lockExtensions,fixedCount:i.fixedCount,combo:i.combo,lost:i.lost}}function uy(i){return cy(JSON.stringify(hy(i)))}const dy=Object.freeze([{id:"B01",operationIntervalTicks:18,specialEveryTicks:null,style:"training"},{id:"B02",operationIntervalTicks:15,specialEveryTicks:1500,style:"pressure"},{id:"B03",operationIntervalTicks:13,specialEveryTicks:1200,style:"relief"},{id:"B04",operationIntervalTicks:11,specialEveryTicks:1800,style:"gravity"},{id:"B05",operationIntervalTicks:9,specialEveryTicks:null,style:"adaptive"}]),qh=Object.freeze([{id:"easy",intervalMultiplier:2,candidateLimit:8,nextLookahead:0},{id:"normal",intervalMultiplier:1,candidateLimit:32,nextLookahead:1},{id:"hard",intervalMultiplier:.75,candidateLimit:64,nextLookahead:3}]);function gd(i,e){return Math.max(1,Math.round(i.operationIntervalTicks*e.intervalMultiplier))}function fy(i){return Array.from({length:10},(e,t)=>22-i.cells.filter(s=>s.x===t).reduce((s,r)=>Math.min(s,r.y),22))}function py(i){return i.slice(1).reduce((e,t,n)=>e+Math.abs(t-i[n]),0)}function my(i,e,t){const n=t.id==="B05"&&us(i)>=10?1.2:.8,s=t.id==="B05"&&us(i)<10?.6:.45,r=fy(e);return n*(e.lastLock?.clearedRows??0)-s*r.reduce((a,o)=>a+o,0)-.8*_l(e)-.25*py(r)}function _d(i,e,t=1){let n=i;const s=i.fixedCount;for(let r=0;r<e.length;r+=1){const a=r===0?0:t-1;for(let l=0;l<a;l+=1)if(n=js(n,[]).state,n.lost||n.fixedCount!==s)return null;const o=e[r];if(n=js(n,[o]).state,n.events.some(l=>l.type==="input-rejected")||r<e.length-1&&(n.lost||n.fixedCount!==s))return null}return n.lastLock&&n.fixedCount===s+1?n:null}function*gy(i,e=!0){const t=new Set;for(const n of e?[!1,!0]:[!1])if(!(n&&i.holdUsed))for(let s=0;s<4;s+=1)for(let r=0;r<10;r+=1){const a=[];n&&a.push("hold");for(let h=0;h<s;h+=1)a.push("rotate-cw");const o=a.reduce((h,f)=>js(h,[f]).state,i),l=r-o.active.x;for(let h=0;h<Math.abs(l);h+=1)a.push(l<0?"left":"right");a.push("hard-drop");const c=a.join(",");_d(i,a)&&!t.has(c)&&(t.add(c),yield a)}}function vd(i,e,t,n,s=!0){const r=[];for(const a of gy(i,s)){const o=_d(i,a,t);if(o&&(r.push({actions:a,result:o,score:my(i,o,e)}),r.length>=n))break}return r}function _y(i,e,t,n,s){let r=i,a=0,o=.35;const l=Math.min(2,t.candidateLimit);for(let c=0;c<n;c+=1){const h=vd(r,e,s,l,!1);if(h.length===0)return-1e6;h.sort((u,d)=>d.score-u.score||u.actions.join(",").localeCompare(d.actions.join(",")));const f=h[0];a+=f.score*o,o*=.5,r=f.result}return a}function Yh(i,e,t){const n=Math.min(t.nextLookahead,i.next.length),s=gd(e,t),r=vd(i,e,s,t.candidateLimit).map(o=>({...o,score:o.score+_y(o.result,e,t,Math.max(0,n-(i.hold===null&&o.actions.includes("hold")?1:0)),s)}));if(r.length===0)throw new Error("No legal boss action from the supplied board state");r.sort((o,l)=>l.score-o.score||o.actions.join(",").localeCompare(l.actions.join(",")));const a=r[0];return{bossId:e.id,difficulty:t.id,actions:a.actions,candidateCount:r.length,lookaheadUsed:n,expectedHash:uy(a.result),score:a.score}}function vy(i,e,t){return!i.specialEveryTicks||e<=0||e%i.specialEveryTicks!==0?null:i.id==="B02"?{rows:1,cancelOnly:!1,special:"B02-pressure"}:i.id==="B03"?{rows:2,cancelOnly:!0,special:"B03-relief"}:i.id==="B04"?{rows:2,cancelOnly:!1,special:"B04-pressure"}:null}function $h(i,e){if(!Number.isInteger(i)||i<0||i>4)throw new Error("clearedRows must be 0..4");const t=[0,0,1,2,4][i],n=i===0?0:e>=4?2:e>=2?1:0;return Math.min(6,t+n)}function xy(i,e={}){const t=[...e.playerItems??[]],n=[...e.bossItems??[]];return{seed:i>>>0,tick:0,player:Hh(i^324508639),boss:Hh(i^610839776),incomingPlayer:[],incomingBoss:[],packetSequence:0,packetRngState:i>>>0||1831565813,playerHoleHistory:[],bossHoleHistory:[],playerItems:t,bossItems:n,initialPlayerItems:[...t],initialBossItems:[...n],result:"running"}}function Sy(i,e){let t=i>>>0||1831565813;t^=t<<13,t^=t>>>17,t^=t<<5,t>>>=0;let n=t%10;return e.length>=2&&e.at(-1)===n&&e.at(-2)===n&&(n=(n+1+t%9)%10),{hole:n,state:t||1831565813}}function ho(i,e){const t=i.map(s=>({...s}));let n=e;for(;n>0&&t.length>0;){const s=t[0],r=Math.min(s.rows,n);n-=r,r===s.rows?t.shift():t[0]={...s,rows:s.rows-r}}return{packets:t,rows:n}}function Zh(i,e,t){if(t?.cancelOnly){const r=ho(i,e);return{packets:ho(r.packets,t.rows).packets,outgoing:r.rows}}const n=Math.min(6,e+(t?.rows??0)),s=ho(i,n);return{packets:s.packets,outgoing:s.rows,...t?.special?{special:t.special}:{}}}function Br(i,e,t,n,s,r,a){if(t<=0)return{packets:[...e],sequence:i.packetSequence,rngState:i.packetRngState,history:[...s]};const o=Sy(i.packetRngState,s),l=i.packetSequence+1,c={id:`${i.seed.toString(16).padStart(8,"0")}-${n}-${String(l).padStart(6,"0")}`,rows:t,hole:o.hole,dueTick:r,source:n,...a?{special:a}:{}};return{packets:[...e,c],sequence:l,rngState:o.state,history:[...s.slice(-1),o.hole]}}function Jh(i,e,t){if(!i.lastLock)return{board:i,packets:[...e]};let n=4,s=i;const r=[];for(const a of e){if(a.dueTick>t||n===0){r.push(a);continue}const o=Math.min(a.rows,n);s=ny(s,o,a.hole),n-=o,a.rows>o&&r.push({...a,rows:a.rows-o})}return{board:s,packets:r}}function yy(i,e){const t=us(i),n=us(e);if(t!==n)return t<n?"player":"boss";const s=_l(i),r=_l(e);return s!==r?s<r?"player":"boss":"draw"}function My(i,e){if(i.result!=="running")return i;const t=i.tick+1;let n=js(i.player,e.player).state,s=js(i.boss,e.boss).state;const r=$h(n.lastLock?.clearedRows??0,n.combo),a=$h(s.lastLock?.clearedRows??0,s.combo),o=Zh(i.incomingPlayer,r,e.playerSpecial),l=Zh(i.incomingBoss,a,e.bossSpecial);let c=o.packets,h=l.packets,f=i.packetSequence,u=i.packetRngState,d=[...i.playerHoleHistory],m=[...i.bossHoleHistory],S={...i,tick:t,packetSequence:f,packetRngState:u},g=Br(S,h,o.outgoing,"player",d,t+120,o.special);h=g.packets,f=g.sequence,u=g.rngState,d=g.history,S={...S,packetSequence:f,packetRngState:u},g=Br(S,c,l.outgoing,"boss",m,t+120,l.special),c=g.packets,f=g.sequence,u=g.rngState,m=g.history,t>=10800&&t<14400&&(t-10800)%600===0&&(S={...S,packetSequence:f,packetRngState:u},g=Br(S,c,1,"sudden-death",m,t,"sudden-death"),c=g.packets,f=g.sequence,u=g.rngState,m=g.history,S={...S,packetSequence:f,packetRngState:u},g=Br(S,h,1,"sudden-death",d,t,"sudden-death"),h=g.packets,f=g.sequence,u=g.rngState,d=g.history);const p=Jh(n,c,t);n=p.board,c=p.packets;const M=Jh(s,h,t);s=M.board,h=M.packets;let E="running";return n.lost&&s.lost?E="draw":n.lost?E="boss":s.lost?E="player":t>=14400&&(E=yy(n,s)),{...i,tick:t,player:n,boss:s,incomingPlayer:c,incomingBoss:h,packetSequence:f,packetRngState:u,playerHoleHistory:d,bossHoleHistory:m,result:E}}function by(i){const e=Sn.findIndex(t=>t.id===i);if(e<0)throw new Error(`Unknown stage ${i}`);return e}class wy{constructor(e,t,n=[],s=!1){this.stageId=e,this.automatePlayer=s;const r=by(e);this.#e=dy[r],this.#n=gd(this.#e,this.#t),this.state=xy(t^(r+1)*66051,{playerItems:n})}stageId;automatePlayer;state;playerLocks=0;bossActionsApplied=0;#e;#t=qh[1];#n;#i=[];#s=[];#a=[];#l=1;#c=1;#h=0;command(e){this.#i.push(e)}activateSlow(){this.#h=this.state.tick+300}tick(){const e=this.state.tick+1;let t=[];if(e>=this.#l){this.#s.length===0&&(this.#s=[...Yh(this.state.boss,this.#e,this.#t).actions]);const a=this.#s.shift();a&&(t=[a],this.bossActionsApplied+=1),this.#l=e+this.#n*(e<this.#h?2:1)}let n=this.#i.splice(0,1);if(n.length===0&&this.automatePlayer&&e>=this.#c){this.#a.length===0&&(this.#a=[...Yh(this.state.player,this.#e,qh[2]).actions]);const a=this.#a.shift();a&&(n=[a]),this.#c=e+Math.max(1,Math.floor(this.#n/2))}const s=this.state.player.fixedCount,r=vy(this.#e,e,us(this.state.boss));this.state=My(this.state,{player:n,boss:t,...r?{bossSpecial:r}:{}}),this.playerLocks+=this.state.player.fixedCount-s}}const Kh={B01:{label:"蒼光の玄関口",background:465455,bossSilhouette:"ANCHOR"},B02:{label:"紅砂の回廊",background:2822424,bossSilhouette:"MANTIS"},B03:{label:"氷晶の漂流域",background:1057851,bossSilhouette:"CROWN"},B04:{label:"雷雲の狭間",background:2168893,bossSilhouette:"WYVERN"},B05:{label:"白夜の中枢",background:1582121,bossSilhouette:"CITADEL"}};function ua(i){return{stageId:i,...Kh[i],label:D(Kh[i].label)}}const Ey={I:4446719,O:16765286,T:13007103,S:7268256,Z:16739179,J:7113983,L:16753228,G:6846348};function Ty(i){return Ey[i]}const Jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ay=new cs(-1,1,1,-1,0,1);class Ry extends it{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}const Cy=new Ry;class sc{constructor(e){this._mesh=new We(Cy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ay)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Py extends ms{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qh extends ms{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ly extends ms{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Iy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Py(Jr),this.copyPass.material.blending=In,this.timer=new Zg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Qh!==void 0&&(a instanceof Qh?n=!0:a instanceof Ly&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const kr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Dy extends ms{constructor(){super(),this.isOutputPass=!0,this.uniforms=Js.clone(kr.uniforms),this.material=new Ku({name:kr.name,uniforms:this.uniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader}),this._fsQuad=new sc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xe.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Il&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ny extends ms{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Uy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ds extends ms{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(r,a,{type:Kt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new $t(r,a,{type:Kt});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new $t(r,a,{type:Kt});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=Uy;this.highPassUniforms=Js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Js.clone(Jr.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,premultipliedAlpha:!0,blending:So,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new bt,this._fsQuad=new sc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ds.BlurDirectionX=new ce(1,0);ds.BlurDirectionY=new ce(0,1);const Cs={strength:.8,radius:.4,threshold:.85,boost:1.6};function Fy(i=1,e=1){return new $t(i,e,{type:Kt,samples:4})}function bi(i){return i.userData.glow=!0,i}class xd{#e;#t;#n=0;#i=0;constructor(e,t,n){t.traverse(s=>{const r=s.material;for(const a of r?Array.isArray(r)?r:[r]:[]){const o=a;!a.userData.glow||a.userData.glowBoosted||!o.color||(o.color.multiplyScalar(Cs.boost),a.userData.glowBoosted=!0)}}),this.#e=new Iy(e,Fy()),this.#t=new ds(new ce(1,1),Cs.strength,Cs.radius,Cs.threshold),this.#e.addPass(new Ny(t,n)),this.#e.addPass(this.#t),this.#e.addPass(new Dy)}setSize(e,t){e===this.#n&&t===this.#i||(this.#n=e,this.#i=t,this.#e.setSize(e,t))}setIntensity(e){this.#t.strength=Cs.strength*(1+Math.max(0,e))}render(){this.#e.render()}dispose(){this.#t.dispose(),this.#e.dispose()}}class Oy{constructor(e,t){this.preferences=e,this.reducedMotion=t,this.#n.count=0,this.#n.frustumCulled=!1,this.#n.renderOrder=4,this.group.add(this.#n)}preferences;reducedMotion;group=new It;#e=[];#t=[];#n=new Pn(new dt(1,1,.12),bi(new bt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})),600);#i=new Oe;#s=new Ce;#a=new L;#l=0;#c=-1;#h=0;#d=0;fire(e,t){this.#f(e,t,this.reducedMotion?4:12,16768901,2)}contact(e,t){this.#f(e,t,this.reducedMotion?6:20,11533055,4)}damage(e,t){this.#f(e,t,this.reducedMotion?10:40,16746108,5),this.#d=.25}clear(e,t={}){this.#d=Math.min(.3,.12+e.length*.025);const n=this.preferences.flashing&&!this.reducedMotion&&this.#l-this.#c>=.4;n&&(this.#c=this.#l);const s=Math.round((this.reducedMotion?2:8)*(t.sparks??1)),[r,a]=t.warm?[16751181,16769126]:[9762047,16765286],o=t.warm?[16751181,16769126]:[8975615,16768901];for(const l of e){const c=10.5-l;for(let h=0;h<10;h+=1)this.#f(h-4.5,c,s,h%2?a:r,6);for(const[h,f]of o.entries()){const u=new We(new ec(.92,1,48),new bt({color:f,transparent:!0,opacity:.9,depthWrite:!1,side:qt,toneMapped:!1}));u.position.set(0,c,.8),u.renderOrder=5,this.group.add(u),this.#t.push({mesh:u,age:h===1?-.1:0,life:.65,ring:!0})}if(n){const h=new We(new di(10.5,.7),new bt({color:15007743,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}));h.position.set(0,c,.7),h.renderOrder=5,this.group.add(h),this.#t.push({mesh:h,age:0,life:.24,ring:!1})}}}update(e,t,n){if(this.#l+=e,this.#d=Math.max(0,this.#d-e),!this.reducedMotion&&this.#l-this.#h>.045){this.#h=this.#l;for(const s of t.slice(0,12))this.#f(s.x,s.y,2,16770981,.6)}for(let s=this.#e.length-1;s>=0;s-=1){const r=this.#e[s];if(r.age+=e,r.age>=r.life){this.#e.splice(s,1);continue}r.x+=r.vx*e,r.y+=r.vy*e,r.vy-=e*3}this.#n.count=this.#e.length;for(const[s,r]of this.#e.entries()){const a=1-r.age/r.life;this.#i.makeRotationZ(r.age*3),this.#i.scale(this.#a.set(r.size*a,r.size*a,1)),this.#i.setPosition(r.x,r.y,.9),n?.(this.#i),this.#n.setMatrixAt(s,this.#i),this.#n.setColorAt(s,this.#s.setHex(r.color).multiplyScalar(.4+a*.6))}this.#n.instanceMatrix.needsUpdate=!0,this.#n.instanceColor&&(this.#n.instanceColor.needsUpdate=!0);for(let s=this.#t.length-1;s>=0;s-=1){const r=this.#t[s];r.age+=e,r.mesh.visible=r.age>=0;const a=Math.max(0,r.age/r.life);if(a>=1){this.group.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.#t.splice(s,1);continue}r.mesh.material.opacity=(1-a)*.8,r.ring?r.mesh.scale.set(1+a*6,.25+a*(this.reducedMotion?.1:1.3),1):r.mesh.scale.y=1-a,n&&(r.mesh.updateMatrix(),n(r.mesh.matrix),r.mesh.matrixAutoUpdate=!1)}}applyCamera(e,t=!1){const n=this.reducedMotion?0:this.#d,s=this.preferences.vibration?Math.sin(this.#l*90)*n*.35:0,r=this.preferences.vibration?Math.cos(this.#l*74)*n*.2:0,a=this.preferences.cameraShake?Math.sin(this.#l*28)*n*.035:0;t?(e.translateX(s),e.translateY(r),e.rotateZ(a)):(e.position.x=s,e.position.y=r,e.rotation.z=a)}#f(e,t,n,s,r){for(let a=0;a<n&&this.#e.length<600;a+=1){const o=Math.random()*Math.PI*2,l=r*(.3+Math.random()*.7);this.#e.push({x:e,y:t,vx:Math.cos(o)*l,vy:Math.sin(o)*l,age:0,life:.25+Math.random()*.5,size:.1+Math.random()*.22,color:s})}}}class By{phase="preview";elapsed=0;advance(e){if(this.phase==="road")return;this.elapsed+=e;const t=this.phase==="preview"?6:3;this.elapsed+1e-8>=t&&(this.elapsed=Math.max(0,this.elapsed-t),this.phase=this.phase==="preview"?"countdown":"road")}skip(){this.phase==="preview"&&(this.phase="countdown",this.elapsed=0)}}const uo=new L(0,1,0),Ps=i=>At.smoothstep(i,0,1),jh=(i,e,t)=>new vn().setFromRotationMatrix(new Oe().makeBasis(i,e,t.clone().negate())),vl={min:0,max:1},ky=1.6,zr={height:8,heightNarrow:3,back:7.5,backNarrow:.5},eu={normal:.5,topDown:.15};function zy(i,e){return At.clamp(i-e*ky,vl.min,vl.max)}const Vr=1.6,Tn={radius:11,drift:12},Hr={sweep:1.1,high:.9,low:.55,closer:.72},Vy=[[190],[210,300],[240,340],[240,340],[270,400]];class Sd{constructor(e,t,n=Vy[e]??[]){this.stageIndex=e,this.length=t;const s=Math.PI*2*Tn.radius/Vr;this.loops=[...n].sort((r,a)=>r-a).map(r=>({start:r,rows:s}))}stageIndex;length;loops;loopAt(e){return this.loops.find(t=>e>=t.start&&e<t.start+t.rows)??null}nearLoop(e){return[e+20.5,e,e-14].some(t=>this.loopAt(t)!==null)}#e(e){const t=this.stageIndex*.8;return new L(28*(Math.sin(e/48+t)-Math.sin(t))+12*Math.sin(e/105),24+10*Math.sin(e/39+t)+4*Math.sin(e/17),-e*Vr)}#t(e){const t=this.#e(e),n=this.#e(e+.05).sub(this.#e(e-.05)).normalize(),s=n.clone().cross(uo).normalize(),r=s.clone().cross(n).normalize(),a=Math.sin(e/48+this.stageIndex*.8)*.075;return s.applyAxisAngle(n,a),r.applyAxisAngle(n,a),{position:t,forward:n,right:s,up:r,quaternion:jh(s,r,n)}}#n(e){let t=0;const n=new L;for(const s of this.loops){if(e<s.start)break;const r=this.#t(s.start-t);if(r.position.add(n),e<s.start+s.rows)return{shift:t,offset:n,loop:s,entry:r};t+=s.rows,n.addScaledVector(r.right,Tn.drift)}return{shift:t,offset:n,loop:null,entry:null}}point(e){const{shift:t,offset:n,loop:s,entry:r}=this.#n(e);if(!s||!r)return this.#e(e-t).add(n);const a=(e-s.start)*Vr/Tn.radius;return r.position.clone().addScaledVector(r.forward,Tn.radius*Math.sin(a)).addScaledVector(r.up,Tn.radius*(1-Math.cos(a))).addScaledVector(r.right,Tn.drift*Ps(a/(Math.PI*2)))}frame(e){const{shift:t,offset:n,loop:s,entry:r}=this.#n(e);if(!s||!r){const u=this.#t(e-t);return u.position.add(n),u}const a=(e-s.start)*Vr/Tn.radius,o=a/(Math.PI*2),l=Tn.drift*6*o*(1-o)/(Math.PI*2),c=r.forward.clone().multiplyScalar(Tn.radius*Math.cos(a)).addScaledVector(r.up,Tn.radius*Math.sin(a)).addScaledVector(r.right,l).normalize(),h=r.forward.clone().multiplyScalar(-Math.sin(a)).addScaledVector(r.up,Math.cos(a)).normalize(),f=c.clone().cross(h).normalize();return{position:this.point(e),forward:c,right:f,up:h,quaternion:jh(f,h,c)}}cell(e,t,n,s=.42){const r=this.frame(e+20.5-n);return r.position.addScaledVector(r.right,t-4.5).addScaledVector(r.up,s),r}effectMatrix(e,t){const n=new L().setFromMatrixPosition(t),s=this.frame(e+10+n.y),r=new Oe().makeBasis(s.right,s.forward,s.up);t.setPosition(0,0,0).premultiply(r),t.setPosition(s.position.addScaledVector(s.right,n.x).addScaledVector(s.up,n.z))}cameraPose(e,t,n,s,r,a,o=0){const l=Ps(t/.5),c=At.clamp((1.25-r)/.65,0,1),h=this.frame(e),f=At.clamp(o/vl.max,0,1),u=At.lerp(25+c*10,zr.height+c*zr.heightNarrow,l)+f*7,d=At.lerp(7,zr.back+c*zr.backNarrow,l)*(1-f*.7),m=(n-4.5)*l*(1-f),S=V=>{const H=this.frame(e-V);return{origin:H.position.clone().addScaledVector(H.up,u).addScaledVector(H.right,m),up:H.up}},g=At.lerp(58,44,Ps(t))+c*38,p=At.degToRad(g/2),M=Math.tan(p)*.9,E=M*r,x=this.cell(e,n,20.5,.42).position,T=Math.atan(At.lerp(eu.normal,eu.topDown,f)*Math.tan(p)),w=a?Math.sin(s*.65)*.035+Math.sin(s*.27)*.015:0,P=({origin:V,up:H})=>{const J=x.clone().sub(V).normalize(),ie=J.clone().cross(H).normalize().clone().cross(J).normalize(),re=T+w*l,xe=J.clone().multiplyScalar(Math.cos(re)).addScaledVector(ie,Math.sin(re)),Le=a?ie.clone().applyAxisAngle(xe,Math.sin(e/30)*.09*l):ie;return new vn().setFromRotationMatrix(new Oe().lookAt(V,V.clone().add(xe),Le))},_=(V,H)=>{const J=P(H).invert();return V.every(ee=>{const ie=ee.clone().sub(H.origin).applyQuaternion(J);return ie.z<-1e-6&&Math.abs(ie.x)<=-E*ie.z&&Math.abs(ie.y)<=-M*ie.z})};let b=0;for(;b<14&&this.frame(e+20.5-b).forward.dot(h.forward)<.8;)b++;const C=[b,7,14].filter(V=>V>=b).flatMap(V=>[0,9].map(H=>this.cell(e,H,V,.84).position)),R=[];for(const V of[-.5,9.5])for(const H of[18.5,22])for(const J of[0,.84])R.push(this.cell(e,V,H,J).position);const N=(V,H)=>{if(_(V,S(d)))return 0;let J=0,ee=H;for(let ie=0;ie<20;ie++){const re=(J+ee)/2;_(V,S(d+re))?ee=re:J=re}return ee},k=this.nearLoop(e)?5:25,Y=Math.max(f<1?N(C,k)*(1-f):0,N(R,k)),B=S(d+Y);return{position:B.origin,quaternion:P(B),fov:g}}previewPose(e,t,n){const s=this.cameraPose(0,0,4.5,0,t,n),r=this.point(this.length/2),a=this.length*.84+50,o=58,l=Math.min(o*Math.PI/360,Math.atan(Math.tan(o*Math.PI/360)*t)),c=n?e*.045:0,h=new L(.65+c,.9,.75-c).normalize().multiplyScalar(a/Math.sin(l)),f=r.clone().add(h),u=new vn().setFromRotationMatrix(new Oe().lookAt(f,r,uo)),d=n?Ps((e-3.5)/2.5):e>=6?1:0;return f.lerp(s.position,d),u.slerp(s.quaternion,d),{position:f,quaternion:u,fov:At.lerp(o,s.fov,d)}}flyoverPose(e,t,n){if(!n)return this.previewPose(0,t,!1);const s=Ps(At.clamp(e,0,1)),r=this.point(this.length/2),a=58,o=Math.min(a*Math.PI/360,Math.atan(Math.tan(a*Math.PI/360)*t)),l=(this.length*.84+50)/Math.sin(o)*At.lerp(1,Hr.closer,s),c=Math.atan2(.65,.75)+Hr.sweep*s,h=new L(Math.sin(c),At.lerp(Hr.high,Hr.low,s),Math.cos(c)).normalize().multiplyScalar(l),f=r.clone().add(h),u=new vn().setFromRotationMatrix(new Oe().lookAt(f,r,uo));return{position:f,quaternion:u,fov:a}}}const er=[{name:"ネオン都市の光回廊",sky:527914,horizon:3752824,ground:1186870,accent:4648703,second:16278733},{name:"砂海に眠る環状遺跡",sky:3414846,horizon:15308144,ground:9063235,accent:16764801,second:16742763},{name:"オーロラの氷晶峡谷",sky:399922,horizon:3308184,ground:1391705,accent:9371615,second:9214975},{name:"雷雲を渡る浮遊諸島",sky:1512751,horizon:7631781,ground:2631744,accent:15057919,second:16764523},{name:"白夜の空中都市",sky:3624571,horizon:15713487,ground:5268609,accent:12255222,second:16767896}];function Hy(i){const e=new It,t=er[i.stageIndex];let n=1709+i.stageIndex*29;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=(_,b=0)=>new ri({color:_,emissive:b,emissiveIntensity:.4,roughness:.7,metalness:.25}),a=_=>bi(new bt({color:_,toneMapped:!1})),o=new We(new os(2600,32,20),new Ut({side:Yt,depthWrite:!1,uniforms:{zenith:{value:new Ce(t.sky)},horizon:{value:new Ce(t.horizon)}},vertexShader:"varying vec3 vPosition; void main(){vPosition=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"uniform vec3 zenith; uniform vec3 horizon; varying vec3 vPosition; void main(){float h=clamp(normalize(vPosition).y*.8+.12,0.0,1.0); gl_FragColor=vec4(mix(horizon,zenith,h),1.0);}"}));o.position.copy(i.point(i.length/2)),e.add(o);const l=new We(new di(2600,2600),r(t.ground));l.rotation.x=-Math.PI/2,l.position.set(0,-24,-i.length*.8),e.add(l);const c=[];for(let _=0;_<650;_++)c.push((s()-.5)*1700,110+s()*550,-s()*(i.length*1.6+900)+300);e.add(new Bu(new it().setAttribute("position",new ke(c,3)),new Jl({color:14808319,size:1.1,transparent:!0,opacity:.7})));const h=new We(new os(i.stageIndex===1?40:28,32,24),a(t.second));h.position.set(-190,200,-i.length*.9),e.add(h);const f=new We(new un(49,.35,6,80),a(t.accent));f.position.copy(h.position),f.rotation.set(.65,.25,.3),e.add(f);const u=Math.ceil(i.length/8)*2,d=i.stageIndex===0||i.stageIndex===4,m=i.stageIndex===2,S=i.stageIndex===3,g=d?new dt(1,1,1):m?new nr(.7):S?new xn(1,1,7):new Kl(.7),p=new Pn(g,r(d?i.stageIndex===4?13163245:2438748:t.horizon),u),M=new Pn(new dt(1,1,1),a(t.accent),u*(d?5:1)),E=new Pn(new Zs(1,1),r(S?10658500:12507869),u),x=new wt;let T=0;for(let _=0;_<u;_++){const b=Math.floor(_/2)*8,C=i.frame(b),R=_%2?1:-1,N=i.loopAt(b)?0:1,k=C.position.clone().addScaledVector(C.right,R*(18+s()*70)),Y=20+s()*(d?60:m?95:55),B=5+s()*11;k.y=S?C.position.y-16-s()*14:Y/2-24,x.position.copy(k),x.rotation.set(0,s()*.6,S?Math.PI:m?R*.15:0),x.scale.set(B*N,Y*N,B*.8*N),x.updateMatrix(),p.setMatrixAt(_,x.matrix),p.setColorAt(_,new Ce().setScalar(.65+s()*.35));for(let V=0;V<(d?5:1);V++)x.position.copy(k),x.position.y+=d?Y*(V/5-.38):S?Y*.5:0,x.scale.set(B*(d||S?1.02:.08)*N,(d||S?.3:Y*.8)*N,B*(d||S?.82:.08)*N),x.updateMatrix(),M.setMatrixAt(T++,x.matrix);x.position.copy(k).add(new L(R*8,S?-5:70,0)),x.rotation.set(0,0,0),x.scale.set((16+s()*16)*N,(3+s()*3)*N,(7+s()*8)*N),x.updateMatrix(),E.setMatrixAt(_,x.matrix)}M.count=T,e.add(p,M),S||i.stageIndex===4?e.add(E):(E.geometry.dispose(),E.material.dispose());const w=new Pn(new Zs(1,1),r(t.ground),60);for(let _=0;_<60;_++){const b=i.frame(_/60*i.length);x.position.copy(b.position).addScaledVector(b.right,(_%2?1:-1)*(140+s()*170)),x.position.y=-35,x.rotation.set(s(),s(),0),x.scale.set(45+s()*60,30+s()*80,45+s()*50),x.updateMatrix(),w.setMatrixAt(_,x.matrix)}if(e.add(w),d){const _=new Qg(1600,80,t.accent,t.accent);_.position.set(0,-23.8,-i.length*.8);const b=_.material;b.transparent=!0,b.opacity=.14,e.add(_)}const P=r(t.second,t.second);for(let _=32;_<i.length;_+=70){if(i.loopAt(_)||i.loopAt(_+20)||i.loopAt(_-20))continue;const b=i.frame(_),C=new It;if(C.position.copy(b.position),C.quaternion.copy(b.quaternion),i.stageIndex===1){for(const N of[-14,14]){const k=new We(new dt(4,37,5),r(12353635));k.position.set(N,-3,0),C.add(k)}const R=new We(new un(14,2,6,32,Math.PI),P);R.position.y=15,C.add(R)}else if(m){const R=new We(new un(34,2.2,6,64,Math.PI),new bt({color:t.accent,transparent:!0,opacity:.35,side:qt,depthWrite:!1}));R.position.y=28,R.rotation.set(.4,.1,.2),C.add(R)}else if(S){const R=new it().setFromPoints([new L(-22,50,0),new L(-26,27,0),new L(-20,30,0),new L(-27,8,0)]);C.add(new ma(R,new ci({color:t.second})));const N=new We(new un(18,.6,6,64),P);N.position.y=34,N.rotation.x=.4,C.add(N)}else{const R=new We(new dt(48,1.3,4),r(6719140));R.position.y=35,C.add(R);const N=new We(new un(19,.25,6,64),a(t.second));N.position.y=35,C.add(N)}e.add(C)}return e}class yd{constructor(e,t,n){this.motion=n,this.course=new Sd(e,t);const s=er[e];this.scene.background=new Ce(s.sky),this.scene.fog=new $l(s.horizon,160,1200);const r=new ju(16773340,2.8);r.position.set(-80,180,30),this.#d=this.#f(),this.scene.add(new Gg(13694463,2306379,2.5),r,Hy(this.course),this.#d),this.#e.count=0,this.#e.frustumCulled=!1,this.#t.count=0,this.#t.frustumCulled=!1,this.#t.renderOrder=2;const a=new We(new dt(1,.55,2.4),this.#i);a.position.z=-.4;const o=new We(new dt(.65,.25,1.05),new ri({color:1456464,metalness:.8,roughness:.15}));o.position.set(0,.4,-.1);const l=new We(new dt(.86,.15,.2),new bt({color:13303807}));l.position.set(0,.2,-1.5),this.#n.add(a,o,l),this.#n.name="ship",this.scene.add(this.#e,this.#t,this.#n)}motion;scene=new Iu;camera=new cn(58,1,.1,5e3);course;#e=new Pn(new dt(.88,.8,1.4),new ri({color:16777215,roughness:.28,metalness:.25,emissive:1192004,emissiveIntensity:.5}),3e3);#t=new Pn(new dt(.97,.86,1.52),new bt({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}),4);#n=new It;#i=new ri({color:16765286,metalness:.6,roughness:.25});#s=new L;#a=0;#l=new Oe;#c=new L(1,1,1);#h=new Ce;#d;sync(e,t,n,s,r=0){const a=s===null?this.course.cameraPose(e.state.distance,e.progress,e.state.playerX,t,n,this.motion,r):this.course.previewPose(s,n,this.motion);this.camera.position.copy(a.position),this.camera.quaternion.copy(a.quaternion),this.camera.aspect=n,this.camera.fov=a.fov,this.camera.updateProjectionMatrix();const o=this.scene.fog;o.near=s===null?160:900,o.far=s===null?1200:4e3;let l=0;const c=(u,d,m)=>{if(l>=3e3||d>=Ge.height)return;const S=this.course.cell(e.state.distance,u,d);this.#l.compose(S.position,S.quaternion,this.#c),this.#e.setMatrixAt(l,this.#l),this.#e.setColorAt(l++,this.#h.setHex(m))};for(const u of e.state.groups)for(const d of u.cells)c(d.x,u.worldY+d.y,d.shot?16765286:5037562);for(const u of e.state.shots)for(const d of e.shotCells(u))c(d.x,d.y,u.controllable?16777215:16765286);this.#e.count=l,this.#e.instanceMatrix.needsUpdate=!0,this.#e.instanceColor&&(this.#e.instanceColor.needsUpdate=!0);const h=s===null?e.landingMarker():[];this.#t.count=h.length;for(const[u,d]of h.entries()){const m=this.course.cell(e.state.distance,d.x,d.y,.46);this.#l.compose(m.position,m.quaternion,this.#c),this.#t.setMatrixAt(u,this.#l)}this.#t.instanceMatrix.needsUpdate=!0;const f=this.course.cell(e.state.distance,e.state.playerX,20.5,.4);this.#n.position.copy(f.position),this.#n.quaternion.copy(f.quaternion),this.#a&&this.#n.position.addScaledVector(this.#s.set(0,1,0).applyQuaternion(f.quaternion),-this.#a),this.#i.color.setHex(e.state.invulnerableTicks>0?11005951:16765286)}sinkShip(e){this.#a=e}setRoadVisible(e){this.#d.visible=e,this.#e.visible=e,this.#t.visible=e,this.#n.visible=e}prepareFlyover(){this.#e.visible=!1,this.#t.visible=!1,this.#n.visible=!1;const e=this.scene.fog;e.near=900,e.far=4e3}dispose(){const e=new Set,t=new Set;this.scene.traverse(n=>{const s=n;if(s.geometry&&e.add(s.geometry),s.material)for(const r of Array.isArray(s.material)?s.material:[s.material])t.add(r)}),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose())}#f(){const e=new It;e.name="track";const t=er[this.course.stageIndex],n=[],s=[],r=[],a=[],o=(u,d,m)=>{const S=this.course.frame(u);return S.position.addScaledVector(S.right,d).addScaledVector(S.up,m)},l=(u,...d)=>d.forEach(m=>u.push(m.x,m.y,m.z)),c=(u,d)=>o(u,Math.cos(d)*6.8,4.1+Math.sin(d)*7.2);for(let u=-18;u<this.course.length+40;u+=2){const d=o(u,-5,0),m=o(u,5,0),S=o(u+2,5,0),g=o(u+2,-5,0);l(n,d,m,S,d,S,g);for(let p=-5;p<=5;p++)l(r,o(u,p,.03),o(u+2,p,.03));for(let p=0;p<20;p++){const M=p/20*Math.PI*2,E=(p+1)/20*Math.PI*2,x=c(u,M),T=c(u,E),w=c(u+2,E),P=c(u+2,M);l(s,x,T,w,x,w,P),u%16===0&&l(a,x,T),p%5===0&&l(a,x,P)}}const h=u=>new it().setAttribute("position",new ke(u,3)),f=h(n);f.computeVertexNormals(),e.add(new We(f,new ri({color:1124153,metalness:.45,roughness:.6,side:qt}))),e.add(new We(h(s),new bt({color:t.accent,side:qt,transparent:!0,opacity:.035,depthWrite:!1}))),e.add(new la(h(r),bi(new ci({color:t.accent,transparent:!0,opacity:.3})))),e.add(new la(h(a),bi(new ci({color:t.accent,transparent:!0,opacity:.65}))));for(const u of[0,this.course.length]){const d=this.course.frame(u),m=new We(new un(6.7,.18,8,48),bi(new bt({color:u===0?t.accent:16765286})));m.position.copy(d.position).addScaledVector(d.up,4.1),m.quaternion.copy(d.quaternion),m.scale.y=1.07,e.add(m)}return e}}const tu={normal:300,finale:480};function Gy(i){return i==="B05"?tu.finale:tu.normal}class Wy{constructor(e){this.length=e}length;#e=0;tick(){this.#e=Math.min(this.length,this.#e+1)}skip(){this.#e=this.length}get done(){return this.#e>=this.length}get progress(){return this.length<=0?1:this.#e/this.length}get beat(){return this.progress<.4?"approach":this.progress<.7?"reveal":"ready"}}function Xy(i){return i>=15?3:i>=10?2:i>=5?1:0}function qy(i,e){const t=new Set(i.map(n=>n.id));return e.filter(n=>n.source==="player"&&!t.has(n.id)).reduce((n,s)=>n+s.rows,0)}const Yy=.35;function $y(i){return i>=Yy}const sn={fov:50,margin:1.1,gap:4,boardWidth:10,boardRows:20,content:{halfWidth:12,halfHeight:12.5,centerY:2},ahead:36,height:12};function ji(i){const e=(sn.boardWidth+sn.gap)/2;return i==="player"?-e:e}function Zy(i,e=sn.fov){const t=Math.tan(e*Math.PI/360),n=t*Math.max(.1,i);return Math.max(sn.content.halfWidth/n,sn.content.halfHeight/t)*sn.margin}const fs=i=>new ri({color:i,emissive:i,emissiveIntensity:.18,metalness:.55,roughness:.35}),ir=i=>bi(new bt({color:i,toneMapped:!1,transparent:!0})),ct=(i,e,t=0,n=0,s=0)=>{const r=new We(i,e);return r.position.set(t,n,s),r},Jy=(i,e,t)=>new tc(new Xu([new ce(...i),new ce(...e),new ce(...t)]));function Ky(){const i=fs(6061480),e=new It,t=ct(new Ai(.8,.8,12,16),i,0,1),n=ct(new un(2,.5,10,28),i,0,8.5),s=ct(new Ai(.55,.55,8,12),i,0,5);s.rotation.z=Math.PI/2;const r=ct(new un(5,.7,10,32,Math.PI),i,0,-2.5);r.rotation.z=Math.PI;const a=ct(new xn(1.2,2.6,4),i,-5,-1.6),o=ct(new xn(1.2,2.6,4),i,5,-1.6),l=ct(new nr(1.3),ir(8382975),0,5,.9);return e.add(t,n,s,r,a,o,l),{group:e,core:l,parts:[a,o,n],materials:[i]}}function Qy(){const i=fs(12867388),e=new It,t=ct(new ga(1.4,7,6,12),i,0,0);t.rotation.z=.25;const n=ct(new xn(1.6,3,3),i,-1.3,6);n.rotation.z=Math.PI;const s=l=>{const c=new It;c.add(ct(new dt(.6,5,.6),i,0,-2.5));const h=ct(new un(2.4,.35,6,18,Math.PI*.8),i,l*1.6,-5.2);return h.rotation.z=l>0?-.4:Math.PI+.4,c.add(h),c.position.set(l*2.2,4,.6),c.rotation.z=l*.5,c},r=s(-1),a=s(1),o=ct(new os(.7,16,12),ir(16773258),-1.3,6.4,1.1);return e.add(t,n,r,a,o),{group:e,core:o,parts:[r,a],materials:[i]}}function jy(){const i=fs(10479871),e=new It,t=ct(new Ai(6,6.4,2.6,32,1,!0),i,0,0),n=ct(new un(6.2,.35,8,40),i,0,-1.3);n.rotation.x=Math.PI/2;const s=[];for(let a=0;a<8;a+=1){const o=a/8*Math.PI*2,l=ct(new xn(.9,a%2?3.4:5,6),i,Math.cos(o)*5.6,a%2?2.9:3.6,Math.sin(o)*5.6);s.push(l)}const r=ct(new nr(1.8),ir(11924479),0,2.6);return e.add(t,n,...s,r),{group:e,core:r,parts:[s[0],s[3],s[5]],materials:[i]}}function eM(){const i=fs(9072598),e=new It,t=ct(new ga(1.6,5,6,12),i,0,0);t.rotation.z=Math.PI/2;const n=ct(new xn(1,4,8),i,-3.6,2);n.rotation.z=.9;const s=ct(new xn(.9,2.6,4),i,-5.6,3.4);s.rotation.z=Math.PI/2;const r=ct(new xn(.8,7,8),i,5.5,-.6);r.rotation.z=-1.7;const a=h=>{const f=ct(Jy([0,0],[h*9,5],[h*7,-3]),new ri({color:7165880,side:qt,metalness:.3,roughness:.6}),h*.5,1,-.5);return f.rotation.y=h*.35,f},o=a(-1),l=a(1),c=ct(new os(.55,12,10),ir(16764523),-5.9,3.8,.7);return e.add(t,n,s,r,o,l,c),{group:e,core:c,parts:[o,l,r],materials:[i]}}function tM(){const i=fs(14674165),e=fs(16767896),t=new It,n=[],s=[[0,0,2.4,14],[-4.5,.5,1.6,9],[4.5,.5,1.6,10],[-2.5,-3,1.4,7],[2.5,-3,1.4,8],[0,3.5,1.5,11]];for(const[o,l,c,h]of s){t.add(ct(new Ai(c,c*1.1,h,12),i,o,h/2-6,l));const f=ct(new xn(c*1.35,c*2.2,12),e,o,h-6+c*1.1,l);n.push(f)}const r=ct(new dt(12,3,1.2),i,0,-4.5,2),a=ct(new Zs(1.6,1),ir(16771248),0,4,2.6);return t.add(...n,r,a),t.scale.setScalar(1.35),{group:t,core:a,parts:[n[1],n[2],n[3]],materials:[i,e]}}const nM={B01:Ky,B02:Qy,B03:jy,B04:eM,B05:tM};function iM(i){return nM[i]()}const fo=new L(0,7,-18),sM=24,nu=.4,iu=.6,su=.8,ru={force:1.8,flare:2.4},au=662576;class rM{constructor(e,t){this.options=t,this.#e=iM(e),this.#e.group.position.copy(fo),this.group.add(this.#e.group),this.#t.count=0,this.#t.frustumCulled=!1,this.group.add(this.#t);for(const n of["player","boss"])this.#N(n,ji(n),n==="player"?8708088:16743059);this.#s=this.#B(),this.#s.visible=!1,this.#e.group.add(this.#s)}options;group=new It;#e;#t=new Pn(new dt(.9,.9,.5),new bt({color:16777215,toneMapped:!1}),600);#n=[];#i=[];#s;#a=[];#l=new Oe;#c=new Ce;#h=new Map;#d=0;#f=0;#M=0;#_=1;#u=[];#b=new Ce(7329535);#p=0;#S=!1;#w=1;#y=0;#g=su;#T=null;get cellCount(){return this.#t.count}get detachedParts(){return this.#h.size}get crackVisible(){return this.#s.visible}get flinching(){return this.#d>0}get flaring(){return this.#y>0}place(e){this.group.position.copy(e.position),this.group.quaternion.copy(e.quaternion),this.group.updateMatrixWorld(!0)}createLabels(e){const t=(n,s,r)=>{const a=document.createElement("canvas");a.width=512,a.height=128;const o=a.getContext("2d");o.font="700 64px system-ui, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillStyle=r,o.fillText(n,256,64);const l=new Km(new Uu({map:new sg(a),transparent:!0,depthWrite:!1}));l.scale.set(8,2,1),l.position.set(s,13.2,0),this.#a.push(l),this.group.add(l),s===ji("player")&&this.#u.push(l)};t(D("あなた"),ji("player"),"#dff8ff"),t(e,ji("boss"),"#ffd3dc")}setIntro(e){this.#_=At.clamp(e,0,1);const t=At.smoothstep(this.#_,.4,.7);this.#e.group.visible=this.#_>=.4,this.#e.group.position.y=fo.y-sM*(1-t);const n=At.smoothstep(this.#_,.7,1);for(const s of this.#n)s.opacity=.15+.85*n;for(const s of this.#i)s.opacity=.06+(iu-.06)*n;for(const s of this.#a)s.material.opacity=n;this.#t.visible=n>0}syncBoards(e,t){this.#T={player:e,boss:t};let n=0;const s=(r,a,o)=>{for(const l of o){if(n>=600)return;this.#l.makeTranslation(r+l.x-4.5,21-l.y-9.5+a,0),this.#t.setMatrixAt(n,this.#l),this.#t.setColorAt(n,this.#c.setHex(Ty(l.value))),n+=1}};s(ji("player"),this.#p,[...e.cells,...ha(e.active)]),s(ji("boss"),0,[...t.cells,...ha(t.active)]),this.#t.count=n,this.#t.instanceMatrix.needsUpdate=!0,this.#t.instanceColor&&(this.#t.instanceColor.needsUpdate=!0)}flinch(){this.#d=nu}crumble(e=!1){if(this.#S)return;this.#S=!0,this.#s.visible=!1;const t=e?ru.force:1;let n=0;for(const s of this.#e.group.children)s!==this.#s&&(n+=1,this.#h.has(s)||this.#h.set(s,new L(Math.sin(n*2.1)*4,3+n%3,2+n%2).multiplyScalar(t)));this.#g=e?ru.flare:su,this.#y=this.options.flashing?this.#g:0}sinkPlayer(e){const t=-26*At.smootherstep(At.clamp(e,0,1),0,1);for(const n of this.#u)n.position.y+=t-this.#p;this.#p=t,this.#T&&this.syncBoards(this.#T.player,this.#T.boss)}setDamage(e){if(this.#M=e,this.#s.visible=e>=1,e>=2)for(const t of this.#e.parts.slice(0,2))this.#h.has(t)||this.#h.set(t,new L((Math.random()-.5)*3,2,1.5));for(const t of this.#e.materials)t.emissiveIntensity=.18-e*.04}update(e){this.#f+=e,this.#d=Math.max(0,this.#d-e);const t=this.#d/nu,n=this.options.motion?Math.sin(this.#f*.9)*.04:0;this.#e.group.rotation.set(-.35*t,n,this.options.motion?Math.sin(this.#f*.6)*.03:0),this.#e.group.position.z=fo.z-2*t;for(const[r,a]of this.#h)a.y-=18*e,r.position.addScaledVector(a,e),r.rotation.x+=e*2;const s=this.#e.core.material;if(this.#S?(this.#w=Math.max(0,this.#w-e*2),s.opacity=this.#w):s.opacity=this.#M>=3&&this.options.flashing?.55+.45*Math.abs(Math.sin(this.#f*14)):this.#M>=3?.7:1,this.#y>0){this.#y=Math.max(0,this.#y-e);for(const r of this.#i)r.color.setHex(au).lerp(this.#b,this.#y/this.#g)}}cameraPose(e,t,n=0){const s=Zy(e),r=this.options.motion?new L(Math.sin(t*.35)*.6,Math.sin(t*.27)*.3,0):new L,a=new L(Math.sin(n)*s,sn.content.centerY,Math.cos(n)*s).add(r).applyMatrix4(this.group.matrixWorld),o=new L(0,sn.content.centerY,0).applyMatrix4(this.group.matrixWorld),l=new L(0,1,0).applyQuaternion(this.group.quaternion),c=new vn().setFromRotationMatrix(new Oe().lookAt(a,o,l));return{position:a,quaternion:c,fov:sn.fov}}dispose(){for(const e of this.#a)e.material.map?.dispose();this.group.traverse(e=>{const t=e;t.geometry?.dispose();for(const n of t.material?Array.isArray(t.material)?t.material:[t.material]:[])n.dispose()})}#N(e,t,n){const s=new bt({color:au,transparent:!0,opacity:iu,depthWrite:!1,side:qt}),r=new We(new di(sn.boardWidth+.6,sn.boardRows+.6),s);r.position.set(t,0,-.4);const a=[[-5.2,-10.2],[5.2,-10.2],[5.2,10.2],[-5.2,10.2],[-5.2,-10.2]].map(([c,h])=>new L(t+c,h,0)),o=bi(new ci({color:n,transparent:!0,opacity:1})),l=new ma(new it().setFromPoints(a),o);this.#i.push(s),this.#n.push(o),this.group.add(r,l),e==="player"&&this.#u.push(r,l)}#B(){const e=this.#e.group;e.updateMatrixWorld(!0);const t=new Set;for(const u of[...this.#e.parts,this.#e.core])u.traverse(d=>t.add(d.id));const n=e.children.filter(u=>!t.has(u.id)),s=new hi;for(const u of n)s.expandByObject(u);const r=s.getSize(new L),a=new Kg,o=new L(0,0,-1),l=(u,d)=>{a.set(new L(u,d,s.max.z+1),o);const m=a.intersectObjects(n,!0)[0];return m?m.point.addScaledVector(o,-.08):null},c=[];let h=7;const f=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296);for(let u=0;u<400&&c.length<120;u+=1){let d=l(s.min.x+f()*r.x,s.min.y+f()*r.y);for(let m=0;m<4&&d;m+=1){const S=l(d.x+(f()-.5)*1.2,d.y-f());if(!S||Math.abs(S.z-d.z)>1.5)break;const g=e.worldToLocal(d.clone()),p=e.worldToLocal(S.clone());c.push(g.x,g.y,g.z,p.x,p.y,p.z),d=S}}return new la(new it().setAttribute("position",new ke(c,3)),new ci({color:1312266}))}}const tn={streakSeconds:3,goSeconds:.8,heraldSeconds:2,sparks:1.8,fovKick:6,fovSeconds:.45,glowSeconds:.6,bloomBoost:.8,bloomSeconds:.5,speedLineFloor:.15,speedLineMax:.5};function aM(i,e,t){return t-e<tn.streakSeconds?i+1:1}function oM(i){return Math.min(4,Math.max(1,Math.floor(i)))}function lM(i,e){const t=e.flashing&&!e.reducedMotion,n=e.cameraShake&&!e.reducedMotion;return{sparks:i>=2?tn.sparks:1,warm:i>=2,edgeGlow:i>=3&&t,fovKick:i>=3&&n?tn.fovKick:0,bloomBoost:i>=4&&t?tn.bloomBoost:0}}function cM(i,e,t,n){if(n||t<=e)return 0;const s=Math.min(1,Math.max(0,(i-e)/(t-e)));return s<tn.speedLineFloor?0:Math.round(s*tn.speedLineMax*100)/100}class hM{#e;#t=0;#n=null;constructor(e){this.#e=[...e].sort((t,n)=>t-n)}update(e,t){for(;this.#t<this.#e.length&&e>=this.#e[this.#t];)this.#t+=1;const n=this.#e[this.#t];if(n===void 0)return{ahead:!1,announce:!1};const s=n-e<=tn.heraldSeconds*Math.max(0,t),r=s&&this.#n!==n;return r&&(this.#n=n),{ahead:s,announce:r}}}const Tt={height:.4,left:-5.6,right:5.6,top:11.6,bottom:-12.4,margin:12};function uM(i,e){const t=(Tt.right-Tt.left)/(Tt.top-Tt.bottom),n=Math.max(1,Math.round(e*Tt.height)),s=Math.max(1,Math.round(n*t));return{x:Tt.margin,y:Tt.margin,width:Math.min(s,Math.max(1,i-Tt.margin*2)),height:n}}const ou={hits:[0,1,2],seconds:[90,150,210]},wi=["S","A","B","C"];function lu(i,e){const t=e.findIndex(n=>i<=n);return wi[t<0?wi.length-1:t]}function dM(i,e){return wi[Math.max(wi.indexOf(lu(i,ou.hits)),wi.indexOf(lu(e,ou.seconds)))]}function fM(i,e){return i===null?e:e===null||wi.indexOf(i)<=wi.indexOf(e)?i:e}const Xt={crumble:120,row:27,grace:24,defeat:90,grand:240,blackout:60},Ns=i=>Tl(i);function pM(i){const e=Math.floor(i);return e>=60?D`${Math.floor(e/60)}分${String(e%60).padStart(2,"0")}秒`:D`${e}秒`}function Md(i,e){return e===null||i>e}function mM(i){const e=i.roadScore+i.bossScore;return[{label:D("道中スコア"),value:Ns(i.roadScore),cue:"move"},{label:D("ボス戦スコア"),value:Ns(i.bossScore),cue:"move"},{label:D("合計"),value:Ns(e),cue:"move"},{label:D("被弾"),value:D`${i.hits}回`,cue:"move"},{label:D("ボス戦タイム"),value:pM(i.bossSeconds),cue:"move"},{label:D("ランク"),value:i.rank,cue:"clear"},{label:D("自己ベスト"),value:Ns(Math.max(e,i.previousBest??0)),cue:Md(e,i.previousBest)?"phase":"move"}]}class cu{constructor(e){this.facts=e,this.rows=mM(e),this.newRecord=Md(e.roadScore+e.bossScore,e.previousBest),this.grand=e.stageId==="B05"}facts;rows;newRecord;grand;#e=0;#t=0;#n=0;#i=!1;get shown(){return this.#t}get done(){return this.#t===this.rows.length}tick(){if(this.#e+=1,this.grand||this.done||this.#e<Xt.crumble||(this.#e-Xt.crumble)%Xt.row!==0)return null;const e=this.rows[this.#t];return this.#t+=1,this.done&&(this.#n=this.#e),e.cue}takeNext(){return!this.grand||this.#i||this.#e<Xt.grand?null:(this.#i=!0,"ending")}confirm(){return this.grand||this.#i||this.#e<Xt.crumble?null:this.done?this.#e-this.#n<Xt.grace?null:(this.#i=!0,"next-course"):(this.#t=this.rows.length,this.#n=this.#e,null)}back(){return null}card(){if(this.grand){const e=(this.#e-(Xt.grand-Xt.blackout))/Xt.blackout;return{kind:"victory",visible:!1,arena:!0,headline:D("全コース制覇"),rows:[],newRecord:!1,primary:"",secondary:null,dim:Math.min(1,Math.max(0,e)),blackout:!0}}return{kind:"victory",visible:this.#e>=Xt.crumble,arena:!0,headline:D`${this.facts.bossName} 撃破`,rows:this.rows.slice(0,this.#t).map(({label:e,value:t})=>({label:e,value:t})),newRecord:this.newRecord&&this.done,primary:this.done?D("次のコースへ"):D("飛ばす"),secondary:null,dim:0}}}class hu{constructor(e,t){this.score=e,this.arena=t}score;arena;#e=0;#t=!1;get progress(){return Math.min(1,this.#e/Xt.defeat)}tick(){return this.#e+=1,null}confirm(){return this.#n("retry")}back(){return this.#n("select")}card(){return{kind:"defeat",visible:this.#e>=Xt.defeat,arena:this.arena,headline:D("あと少し"),rows:[{label:D("今回のスコア"),value:Ns(this.score)}],newRecord:!1,primary:D("もう一度"),secondary:D("コース選択へ"),dim:this.progress}}#n(e){return this.#t||this.#e<Xt.defeat+Xt.grace?null:(this.#t=!0,e)}}const uu={speed:.12,max:.6},gM=6;class _M{constructor(e,t,n,s,r,a,o,l,c,h,f={vibration:!0,flashing:!0,cameraShake:!0,glow:!0},u=()=>"default",d={}){this.canvas=e,this.context=t,this.stageId=n,this.onHud=a,this.onCue=o,this.onDecided=l,this.onTutorialSignal=c,this.practice=h,this.effectPreferences=f,this.device=u,this.hooks=d,this.#P=ua(n),this.#r=h?"road":"preview",!h&&d.skipPreview&&(this.#g.skip(),this.#r=this.#g.phase),this.#H=new vo(n,s,r.shield),this.#K=new hM(h?[]:new Sd(Number(n.slice(1))-1,this.#H.course.length).loops.map(m=>m.start)),this.#x=iy(r.inventory.filter(m=>m==="slow"||m==="laser"),r.skillPoints),this.#v=Ln("reason-initial",u())}canvas;context;stageId;onHud;onCue;onDecided;onTutorialSignal;practice;effectPreferences;device;hooks;#e=null;#t=0;#n=0;#i=null;#s=null;#a=null;#l=null;#c=null;#h=null;#d=null;#f=null;#M=[];#_=null;#u=null;#b=null;#p=null;#S=null;#w=null;#y=!1;#g=new By;#T="";#N=0;#B=-10;#U=0;#C=0;#E=0;#z=0;#V=0;#r="road";#Z=4;#v="";#F=!1;#x;#P;#H;get#o(){return this.practice?.road??this.#H}#m=null;#A=null;#G=null;#O=!1;#W=0;#J=0;#I=0;#L=0;#D=0;#k=!1;#K;load(){this.#e=new cd({canvas:this.canvas,context:this.context,antialias:!0}),this.#e.setPixelRatio(Math.min(devicePixelRatio,1)),this.#e.outputColorSpace=Zt,this.#i=new Iu,this.#i.background=new Ce(this.#P.background),this.#i.fog=new Yl(this.#P.background,.025),this.#s=new cs(-7,7,12,-12,.1,100),this.#s.position.set(0,0,20);const e=new qg(9494527,1.4),t=new ju(16777215,2.5);t.position.set(3,8,10),this.#f=this.#ce(),this.#i.add(e,t,this.#he(),this.#f);const n=new dt(.82,.82,.36),s=new bt({color:16777215,toneMapped:!1});this.#a=new Pn(n,s,3e3),this.#a.count=0,this.#a.frustumCulled=!1,this.#i.add(this.#a),this.#l=new It;const r=new We(new dt(1,1.5,.35),new ri({color:16765286,metalness:.45,roughness:.3}));r.position.y=-.25;const a=new We(new dt(.58,.62,.2),new bt({color:1323081}));a.position.set(0,.3,.3),this.#l.add(r,a),this.#l.position.set(-.5,11-Ge.shipY-1,.4),this.#i.add(this.#l),this.#c=new Pn(new dt(.96,.96,.12),new bt({color:16777215,transparent:!0,opacity:.32,depthWrite:!1,depthTest:!1}),4),this.#c.frustumCulled=!1,this.#c.renderOrder=3,this.#i.add(this.#c),this.#h=new cs(Tt.left,Tt.right,Tt.top,Tt.bottom,.1,100),this.#h.position.set(0,0,20);const o=[[Tt.left,Tt.bottom],[Tt.right,Tt.bottom],[Tt.right,Tt.top],[Tt.left,Tt.top]].flatMap(([c,h])=>[c+.04,h+.04,2]);this.#d=new ig(new it().setAttribute("position",new ke(o,3)),new ci({color:8708088,transparent:!0,opacity:.55})),this.#d.visible=!1,this.#i.add(this.#d);const l=matchMedia("(prefers-reduced-motion: reduce)").matches;if(this.#y=l,this.#_=new Oy(this.effectPreferences,l),this.practice?this.#i.add(this.#_.group):(this.#u=new yd(Number(this.stageId.slice(1))-1,this.#o.course.length,this.effectPreferences.cameraShake&&!l),this.#u.scene.add(this.#_.group)),this.#u){this.#p=new rM(this.stageId,{flashing:this.effectPreferences.flashing,motion:this.effectPreferences.cameraShake&&!l});const c=this.#u.course.frame(this.#o.course.length+sn.ahead);this.#p.place({position:c.position.clone().addScaledVector(c.up,sn.height),quaternion:c.quaternion}),this.#p.createLabels(this.#P.bossSilhouette),this.#p.setIntro(0),this.#u.scene.add(this.#p.group)}this.#u&&this.effectPreferences.glow&&(this.#b=new xd(this.#e,this.#u.scene,this.#u.camera)),this.#$(),this.#R(),this.#e.compile(this.#i,this.#s),this.#u&&(this.#u.sync(this.#o,0,this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight),0),this.#e.compile(this.#u.scene,this.#u.camera))}enter(){this.#j()}exit(){}command(e){if(this.#r==="preview"){e==="fire"&&this.skipPreview();return}if(this.#r!=="countdown"){if(this.#r==="briefing"){e==="fire"&&this.skipCutscene();return}if(this.#r==="victory"||this.#r==="defeat"){e==="fire"&&this.confirmFinale();return}this.#F||(this.practice?this.practice.command(e)&&(e==="fire"&&this.#_?.fire(this.#o.state.playerX-4.5,11-Ge.shipY),this.onCue(e==="fire"?"fire":e.startsWith("rotate-")?"rotate":"move")):this.#r==="road"?this.#te(e):this.#ne(e),this.#$(),this.#R())}}skipPreview(){this.#r==="preview"&&(this.#g.skip(),this.#r=this.#g.phase,this.#R())}skipCutscene(){this.#r!=="briefing"||!this.#S||(this.#S.skip(),this.#R())}confirmFinale(){const e=this.#A?.confirm()??null;e&&this.hooks.onFinished?.(e),this.#R()}backFinale(){const e=this.#A?.back()??null;e&&this.hooks.onFinished?.(e),this.#R()}lookVertical(e){this.#r!=="road"||this.practice||this.#F||(this.#z=zy(this.#z,e))}update(e){if(this.#C+=e,this.#E+=e,this.#I=Math.max(0,this.#I-e/tn.glowSeconds),this.#L=Math.max(0,this.#L-e/tn.fovSeconds),this.#D=Math.max(0,this.#D-e/tn.bloomSeconds),this.#r==="preview"||this.#r==="countdown"){this.#g.advance(e),this.#r=this.#g.phase,this.#r==="road"&&(this.#E=0,this.onCue("go")),this.#R();return}if(this.#r==="victory"||this.#r==="defeat"){const t=this.#A?.tick();t&&this.onCue(t);const n=this.#A instanceof cu?this.#A.takeNext():null;n&&this.hooks.onFinished?.(n),this.#A instanceof hu&&!this.#y&&(this.#O?this.#p?.sinkPlayer(this.#A.progress):this.#u?.sinkShip(gM*this.#A.progress)),this.#p?.update(e),this.#_?.update(e,[],this.#u&&!this.#X()?s=>this.#u.course.effectMatrix(this.#o.state.distance,s):void 0),this.#R();return}if(this.#r==="road"){this.#V+=(this.#z-this.#V)*(1-Math.exp(-12*e)),this.practice?this.practice.tick():this.#o.tick(ry(this.#x,this.#o.state.tick)),this.#l&&(this.#l.position.x=this.#o.state.playerX-4.5,this.#l.children[0].material.color.setHex(this.#o.state.invulnerableTicks>0?11005951:16765286));for(const[t,n]of this.#M.entries())n.position.y=11-(t%12*2+this.#o.state.distance)%24;if(!this.practice){const t=this.#K.update(this.#o.state.distance,this.#o.state.speed);this.#k=t.ahead,t.announce&&this.onCue("loop")}this.#ie(),!this.practice&&this.#o.state.failure?this.#q("boss"):!this.practice&&this.#o.complete&&this.#se()}else if(this.#r==="briefing")this.#S?.tick(),this.#p?.setIntro(this.#S?.progress??1),this.#p?.update(e),(!this.#S||this.#S.done)&&this.#re();else if(this.#m){const t=this.#m.state.player,n=this.#m.state.incomingBoss;this.#m.tick();const s=this.#m.state.player;s.fixedCount===t.fixedCount&&s.active.rotation!==t.active.rotation&&!s.events.some(r=>r.type==="piece-held")&&this.onCue("rotate");for(const r of s.events)r.type==="piece-locked"&&r.clearedRows>0&&this.onCue("clear"),r.type==="garbage-applied"&&this.onCue("damage");qy(n,this.#m.state.incomingBoss)>0&&(this.#p?.flinch(),this.onCue("flinch")),this.#p?.setDamage(Xy(us(this.#m.state.boss))),this.#p?.syncBoards(this.#m.state.player,this.#m.state.boss),this.#p?.update(e),this.#m.state.result!=="running"&&this.#q(this.#m.state.result==="player"?"player":"boss")}!this.#F&&this.#r==="boss"&&this.#E>=240&&this.#q("boss"),this.#_?.update(e,this.#o.state.shots.filter(t=>t.groupId===null).map(t=>({x:t.x-4,y:10-t.y})),this.#u&&!this.#X()?t=>this.#u.course.effectMatrix(this.#o.state.distance,t):void 0),this.#$(),this.#R()}render(){if(this.#j(),this.#u&&this.#e){const e=this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight);this.#u.sync(this.#o,this.#C,e,this.#r==="preview"?this.#g.elapsed:null,this.#V),this.#r==="road"&&this.#L>0&&(this.#u.camera.fov+=tn.fovKick*this.#L,this.#u.camera.updateProjectionMatrix()),this.#b?.setIntensity(this.#r==="road"?tn.bloomBoost*this.#D:0),this.#X()&&this.#p&&this.#ee(e),this.#_?.applyCamera(this.#u.camera,!0),this.#b?this.#b.render():this.#e.render(this.#u.scene,this.#u.camera),this.#r==="road"&&!this.practice&&this.#ae();return}this.#s&&this.#_?.applyCamera(this.#s),this.#e&&this.#i&&this.#s&&this.#e.render(this.#i,this.#s)}#ee(e){const t=this.#u.camera,n=this.#r==="victory"&&!this.#y?Math.min(uu.max,this.#E*uu.speed):0,s=this.#p.cameraPose(e,this.#C,n),r=this.#r!=="briefing"||!this.#w||this.#y?1:At.smoothstep((this.#S?.progress??1)/.4,0,1);r<1&&this.#w?(t.position.lerpVectors(this.#w.position,s.position,r),t.quaternion.slerpQuaternions(this.#w.quaternion,s.quaternion,r),t.fov=At.lerp(this.#w.fov,s.fov,r)):(t.position.copy(s.position),t.quaternion.copy(s.quaternion),t.fov=s.fov),t.aspect=e,t.updateProjectionMatrix()}#X(){return this.#r==="briefing"||this.#r==="boss"||this.#r==="victory"||this.#r==="defeat"&&this.#O}dispose(){this.#b?.dispose(),this.#b=null,this.#p?.dispose(),this.#p=null,this.#u?.dispose(),this.#u=null,this.#i&&this.#i.traverse(e=>{const t=e;t.geometry?.dispose(),(t.material?Array.isArray(t.material)?t.material:[t.material]:[]).forEach(s=>s.dispose())}),this.#e?.dispose(),this.#e=null,this.#i=null,this.#s=null,this.#a=null,this.#l=null,this.#c=null,this.#h=null,this.#d=null,this.#f=null,this.#M.length=0,this.#_=null}#te(e){if(e==="left"||e==="right"){this.#o.move(e==="left"?-1:1),this.#v=D`第${this.#o.state.playerTargetX+1}列へ移動`,this.onTutorialSignal("move"),this.onCue("move");return}if(e==="select-previous"||e==="soft-drop"){this.#o.select(e==="select-previous"?-1:1),this.#v=D`${this.#o.state.currentPiece}型を選択・弾数は無制限`,this.onTutorialSignal("select"),this.onCue("move");return}if(e==="rotate-left"||e==="rotate-right"){const t=this.#o.rotate(e==="rotate-left"?-1:1);this.#v=D(t?"弾を回転・白い半透明マーカーが着弾予定位置":"この向きには回転できません"),t&&(this.onTutorialSignal("rotate"),this.onCue("rotate"));return}if(e==="item1"||e==="item2")return this.#oe(e==="item1"?"slow":"laser");e==="fire"&&this.#o.fire()&&(this.#_?.fire(this.#o.state.playerX-4.5,11-Ge.shipY),this.#v=Ln("reason-fired",this.device()),this.onTutorialSignal("fire"),this.onCue("fire"))}#ne(e){if(!this.#m)return;const t={left:"left",right:"right","rotate-left":"rotate-ccw","rotate-right":"rotate-cw","soft-drop":"soft-drop",fire:"hard-drop",hold:"hold"};if(e==="item1"||e==="item2")return this.#le(e==="item1"?"slow":"laser");const n=t[e];n&&(n==="hard-drop"&&!$y(this.#E)||(this.#m.command(n),this.#v=n==="hard-drop"?D("ハードドロップ"):D`ボス操作: ${D(n)}`,(n==="hard-drop"||n==="soft-drop")&&this.onTutorialSignal("boss-action"),n!=="rotate-ccw"&&n!=="rotate-cw"&&this.onCue(n==="hard-drop"?"fire":"move")))}#ie(){for(const e of this.#o.events.splice(0))if(e.type==="rows-cleared"){this.#U=aM(this.#U,this.#B,this.#C),this.#B=this.#C,this.#N=this.#C+1,this.#T=D`${e.count}行消去！${this.#U>1?D` ${this.#U}連続`:""}`;const t=oM(this.#U);this.#J=t;const n=lM(t,{flashing:this.effectPreferences.flashing,cameraShake:this.effectPreferences.cameraShake,reducedMotion:this.#y});this.#_?.clear(e.rows,{sparks:n.sparks,warm:n.warm}),n.edgeGlow&&(this.#I=1),n.fovKick>0&&(this.#L=1),n.bloomBoost>0&&(this.#D=1),this.#v=D`${e.count}行消去！ 累計${this.#o.state.clearedRows}行`,this.onTutorialSignal("row-clear"),this.onCue("clear")}else if(e.type==="damage")this.#W+=1,this.#_?.damage(this.#o.state.playerX-4.5,10-Ge.shipY),this.#v=D`接触・シールド残り${this.#o.state.shield} / ${Ge.invulnerableTicks/60}秒間無敵`,this.onCue("damage");else if(e.type==="contact"){const t=this.#o.activeShot;if(t){const n=this.#o.shotCells(t)[0];n&&this.#_?.contact(n.x-4.5,10.5-n.y)}this.#v=D("接触後1秒だけ回転可能・次弾を撃つと固定")}}#se(){if(this.#r!=="road")return;this.#r="briefing",this.#E=0,this.#S=new Wy(Gy(this.stageId));const e=this.#u?.camera;this.#w=e?{position:e.position.clone(),quaternion:e.quaternion.clone(),fov:e.fov}:null,this.#v="",this.#I=0,this.#L=0,this.#D=0,this.#k=!1,this.onCue("phase")}#re(){this.#r="boss",this.#E=0;const e=ay(this.#x,this.#o.state.meter);this.#x=e.runtime,this.#o.state={...this.#o.state,meter:e.meter},this.#m=new wy(this.stageId,this.#o.seed,this.#x.inventory),this.#v=Ln("reason-boss",this.device()),this.#p?.setIntro(1),this.#p?.syncBoards(this.#m.state.player,this.#m.state.boss),this.#u?.setRoadVisible(!1),this.#_&&(this.#_.group.visible=!1),this.onCue("phase")}#q(e){if(this.#F)return;this.#F=!0,this.#G={...this.#Q(),reason:"",celebration:"",go:!1,loopAhead:!1,speedLines:0,chainGlow:0,chainLevel:0},this.#I=0,this.#L=0,this.#D=0,this.#k=!1;const t=e==="player";this.#O=this.#r==="boss";const n=this.#O?this.#E:0,s=t?dM(this.#W,n):null;this.#A=t?new cu({stageId:this.stageId,bossName:this.#P.bossSilhouette,roadScore:this.#o.state.score,bossScore:(this.#m?.playerLocks??0)*100,hits:this.#W,bossSeconds:n,rank:s,previousBest:this.hooks.previousBest??null}):new hu(this.#Y(),this.#O),this.#r=t?"victory":"defeat",this.#E=0,this.#v="",t&&this.#p?.crumble(this.stageId==="B05"),this.onDecided(e,{score:this.#Y(),shield:this.#o.state.shield,inventory:this.#x.inventory,skillPoints:this.#x.skillPoints,rank:s}),t&&this.onCue(this.stageId==="B05"?"fanfare-grand":"fanfare-clear")}#Y(){return this.#o.state.score+(this.#m?.playerLocks??0)*100}#R(){const e=this.#A?.card()??null;this.onHud(e&&this.#G?{...this.#G,phase:this.#r.toUpperCase(),finale:e}:this.#Q())}#Q(){const e=this.#m?.state.player,t=this.#o.state,n=this.#r==="boss"&&e?e.active.kind:t.currentPiece,s=this.#m?.state.incomingPlayer.reduce((r,a)=>r+a.rows,0)??0;return{stage:this.practice?D("練習"):this.stageId,stageLabel:this.practice?D("チュートリアル"):this.#P.label,phase:this.#r.toUpperCase(),previewLabel:er[Number(this.stageId.slice(1))-1].name,countdown:this.#r==="countdown"?Math.max(1,Math.ceil(3-this.#g.elapsed)):null,score:this.#Y(),shield:t.shield,invulnerable:this.#r==="road"&&!this.practice&&!t.failure?t.invulnerableTicks/60:0,seconds:this.#r==="boss"?Math.max(0,240-this.#E):Math.max(0,(this.#o.course.length-t.distance)/Math.max(.1,t.speed)),current:n,rotation:this.#r==="boss"&&e?e.active.rotation:t.rotation,next:this.#r==="boss"&&e?e.bag.next:si,hold:this.#r==="boss"&&e?e.hold:null,items:this.#x.inventory.map(r=>r==="slow"?"スロー":"レーザー"),meter:t.meter,skills:this.#r==="road"?Math.min(5,this.#x.skillPoints+Math.floor(t.meter/20)):this.#x.skillPoints,progress:this.#o.progress,speed:t.speed,lock:this.#o.lockRemaining,rotating:this.#o.activeShot?D("発射済みの弾"):D("選択中の弾"),target:this.#r==="road"?D`第${Math.round(t.playerX)+1}列・消去${t.clearedRows}行`:D`${this.#P.bossSilhouette} / 予告${s}行`,reason:this.practice?this.practice.achieved?D("できました！「次へ」で進みましょう"):D("明るいボタンで練習。「やり直す」で最初から試せます"):this.#v,celebration:this.#C<this.#N?this.#T:"",bossName:this.#P.bossSilhouette,intro:this.#r==="briefing"?this.#S?.progress??0:null,finale:null,go:this.#r==="road"&&!this.practice&&this.#E<tn.goSeconds,loopAhead:this.#r==="road"&&this.#k,speedLines:this.#r==="road"&&!this.practice?cM(t.speed,this.#o.course.initialSpeed,this.#o.course.maxSpeed,this.#y):0,chainGlow:this.#r==="road"?Math.round(this.#I*100)/100:0,chainLevel:this.#C<this.#N?this.#J:0}}#ae(){if(!this.#e||!this.#i||!this.#h||!this.#d)return;const e=Math.max(1,this.canvas.clientWidth),t=Math.max(1,this.canvas.clientHeight),n=uM(e,t);this.#e.setScissorTest(!0),this.#e.setViewport(n.x,n.y,n.width,n.height),this.#e.setScissor(n.x,n.y,n.width,n.height),this.#d.visible=!0,this.#e.render(this.#i,this.#h),this.#d.visible=!1,this.#e.setScissorTest(!1),this.#e.setViewport(0,0,e,t)}#$(){if(!this.#a)return;const e=[];if(this.#r!=="boss"||!this.#m){for(const r of this.#o.state.groups)for(const a of r.cells)e.push({x:a.x-4.5,y:10.5-(r.worldY+a.y),color:a.shot?16765286:4446719,scale:1});for(const r of this.#o.state.shots)for(const a of this.#o.shotCells(r))e.push({x:a.x-4.5,y:10.5-a.y,color:r.controllable?16777215:16765286,scale:1})}const t=new Oe,n=new Ce,s=Math.min(e.length,3e3);for(let r=0;r<s;r+=1){const a=e[r];t.makeScale(a.scale,a.scale,a.scale),t.setPosition(a.x,a.y,0),this.#a.setMatrixAt(r,t),this.#a.setColorAt(r,n.setHex(a.color))}if(this.#a.count=s,this.#a.instanceMatrix.needsUpdate=!0,this.#a.instanceColor&&(this.#a.instanceColor.needsUpdate=!0),this.#c){const r=this.#r==="road"?this.#o.landingMarker():[];this.#c.count=r.length;for(const[a,o]of r.entries())t.makeTranslation(o.x-4.5,10.5-o.y,.3),this.#c.setMatrixAt(a,t);this.#c.instanceMatrix.needsUpdate=!0}}#oe(e){if(!this.#x.inventory.includes(e)){this.#v=D`${D(e==="slow"?"スロー":"レーザー")}を持っていません`;return}if(e==="slow"){const t=Xh(this.#x,e);this.#x=sy(t.runtime,this.#o.state.tick),this.#v=D("SLOW: 群の速度を5秒間50%に低下")}else if(e==="laser"){const t=Math.round(this.#o.state.playerX);if(!this.#o.laser(t)){this.#v=D("この列にはレーザーの対象がありません");return}this.#x=Xh(this.#x,e).runtime,this.#v=D`レーザー: 第${t+1}列を除去`}this.onCue("item")}#le(e){if(!this.#m)return;if(!this.#x.inventory.includes(e)){this.#v=D`${D(e==="slow"?"スロー":"レーザー")}を持っていません`;return}const t=oy(this.#x,e);if(!t.used){this.#v=D("× スキルポイントが足りません");return}this.#x=t.runtime,e==="slow"?(this.#m.activateSlow(),this.#v=D("SLOW: ボスAI操作間隔を5秒間延長")):(this.#m.state={...this.#m.state,player:ly(this.#m.state.player,this.#Z)},this.#v=D`LASER: 自盤面の第${this.#Z+1}列を除去`),this.onCue("item")}#ce(){const e=new It,t=new We(new di(10,22),new bt({color:1190457}));t.position.z=-.6,e.add(t);for(let n=-5;n<=5;n+=1){const s=new We(new dt(Math.abs(n)===5?.12:.018,22,.04),new bt({color:Math.abs(n)===5?7855599:2703694}));s.position.set(n,0,-.4),e.add(s)}for(const n of[-5.3,5.3])for(let s=0;s<12;s+=1){const r=new We(new dt(.25,.85,.08),new bt({color:s%2?2318460:14805689}));r.position.set(n,11-s*2,-.3),e.add(r),this.#M.push(r)}return e}#he(){const e=new Float32Array(360);for(let n=0;n<120;n+=1)e[n*3]=n*47%140/10-7,e[n*3+1]=n*83%240/10-12,e[n*3+2]=-2-n%7;const t=new it;return t.setAttribute("position",new rn(e,3)),new Bu(t,new Jl({color:11069695,size:.055}))}#j(){if(!this.#e||!this.#s)return;const e=Math.max(1,this.canvas.clientWidth),t=Math.max(1,this.canvas.clientHeight);if(e===this.#t&&t===this.#n)return;this.#t=e,this.#n=t,this.#e.setSize(e,t,!1),this.#b?.setSize(e,t);const n=e/t,s=Ge.height/2;this.#s.left=-s*n,this.#s.right=s*n,this.#s.top=s,this.#s.bottom=-s,this.#s.updateProjectionMatrix()}}function vM(){return{unlockedStageIds:["B01"],clears:[],totalScore:0,records:[]}}function xM(i){return{unlockedStageIds:[...i.unlockedStageIds],clears:i.clears.map(e=>({...e})),totalScore:i.totalScore,records:i.clears.map(e=>({stageId:e.stageId,bestScore:e.score,bestRank:null}))}}function SM(i,e,t,n){const s=i.find(o=>o.stageId===e),r={stageId:e,bestScore:Math.max(s?.bestScore??0,t),bestRank:fM(s?.bestRank??null,n)},a=o=>Sn.findIndex(l=>l.id===o);return[...i.filter(o=>o.stageId!==e),r].sort((o,l)=>a(o.stageId)-a(l.stageId))}function du(i){return{unlockedStageIds:["B01"],clears:[],totalScore:0,records:i.records.map(e=>({...e}))}}function bd(i,e,t){const n=Sn[i];if(!n)throw new Error("stageIndex is out of range");const s=(n.seed^e)>>>0;return{stageIndex:i,stageId:n.id,stageSeed:s,score:t.score,shield:t.shield,bag:hd(s),hold:null,inventory:[...t.inventory],meter:0,skillPoints:t.skillPoints}}function xl(i,e){return{...i,seed:e,phase:"road",briefingTicks:0,lastResult:null,startSnapshot:i}}function po(i,e){if(!Number.isInteger(i))throw new Error("seed must be an integer");const t=Sn.findIndex(r=>e.unlockedStageIds.includes(r.id)&&!e.clears.some(a=>a.stageId===r.id)),n=t<0?0:t,s=bd(n,i,{score:e.totalScore,shield:3,inventory:["slow","laser"],skillPoints:0});return xl(s,i>>>0)}function yM(i){if(i.phase!=="road")throw new Error("Road can finish only from road phase");return{...i,phase:"briefing",briefingTicks:0}}function MM(i,e){if(i.phase!=="briefing")throw new Error("Briefing can advance only from briefing phase");if(!Number.isInteger(e)||e<0)throw new Error("ticks must be a non-negative integer");const t=i.briefingTicks+e;return t>=120?{...i,phase:"boss",briefingTicks:120}:{...i,briefingTicks:t}}function bM(i,e,t,n,s=null){if(i.phase!=="boss")throw new Error("Boss result requires boss phase");if(!Number.isInteger(n)||n<0)throw new Error("stageScore must be a non-negative integer");if(t!=="player")return{run:{...i,phase:"result",lastResult:t},profile:e};const a=e.clears.find(c=>c.stageId===i.stageId)?e.clears.map(c=>c.stageId===i.stageId?{...c,score:Math.max(c.score,n)}:c):[...e.clears,{stageId:i.stageId,score:n}],o=Sn[i.stageIndex+1]?.id,l=o&&!e.unlockedStageIds.includes(o)?[...e.unlockedStageIds,o]:[...e.unlockedStageIds];return{run:{...i,score:i.score+n,phase:"result",lastResult:t},profile:{unlockedStageIds:l,clears:a,totalScore:i.score+n,records:SM(e.records,i.stageId,n,s)}}}function wM(i,e){if(i.phase!=="result")throw new Error("Result continuation requires result phase");if(i.lastResult!=="player")return{run:xl(i.startSnapshot,i.seed),profile:e};if(i.stageIndex===Sn.length-1)return{run:{...i,phase:"complete",briefingTicks:0,meter:0},profile:e};const t=bd(i.stageIndex+1,i.seed,{score:i.score,shield:i.shield,inventory:i.inventory,skillPoints:i.skillPoints});return{run:xl(t,i.seed),profile:e}}const Sl="block-shooter",yl="block-shooter-v1",wd=["B01","B02","B03","B04","B05"],EM=["I","O","T","S","Z","J","L"],rc=2,TM=["S","A","B","C"],Xn=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Ci=(i,e)=>Object.keys(i).length===e.length&&e.every(t=>t in i),Jt=(i,e=0,t=Number.MAX_SAFE_INTEGER)=>Number.isInteger(i)&&Number(i)>=e&&Number(i)<=t,da=i=>typeof i=="string"&&wd.includes(i),Ml=i=>typeof i=="string"&&EM.includes(i);function AM(i){if(!Xn(i)||!Ci(i,["rngState","remaining","next","bagsGenerated"]))return!1;const e=i.remaining,t=i.next;return Jt(i.rngState,0,4294967295)&&Jt(i.bagsGenerated)&&Array.isArray(e)&&e.every(Ml)&&Array.isArray(t)&&t.length===3&&t.every(Ml)&&t.every((n,s)=>n===e[s])}function RM(i){return Array.isArray(i)&&i.length<=2&&new Set(i).size===i.length&&i.every(e=>typeof e=="string"&&pd.includes(e))}function Ed(i){return Jt(i.stageIndex,0,4)&&da(i.stageId)&&wd[i.stageIndex]===i.stageId&&Jt(i.stageSeed,0,4294967295)&&Jt(i.score)&&Jt(i.shield,0,3)&&AM(i.bag)&&(i.hold===null||Ml(i.hold))&&RM(i.inventory)&&Jt(i.meter,0,100)&&Jt(i.skillPoints,0,5)}function CM(i){return Xn(i)&&Ci(i,["stageIndex","stageId","stageSeed","score","shield","bag","hold","inventory","meter","skillPoints"])&&Ed(i)}function Td(i,e,t){return!Xn(i)||!Ci(i,["schemaVersion","gameId","contentVersion","updatedAt","payload"])||typeof i.schemaVersion!="number"||!e.includes(i.schemaVersion)||i.gameId!==Sl||i.contentVersion!==yl||!Jt(i.updatedAt)?null:t(i.payload,i.schemaVersion)?i:null}const PM=i=>Td(i,[1],e=>{if(!Xn(e)||!Ci(e,["stageIndex","stageId","stageSeed","score","shield","bag","hold","inventory","meter","skillPoints","seed","phase","briefingTicks","lastResult","startSnapshot"])||!Ed(e))return!1;const t=["road","briefing","boss","result","complete"],n=["player","boss","draw"];return Jt(e.seed,0,4294967295)&&typeof e.phase=="string"&&t.includes(e.phase)&&Jt(e.briefingTicks,0,120)&&(e.lastResult===null||typeof e.lastResult=="string"&&n.includes(e.lastResult))&&CM(e.startSnapshot)&&e.startSnapshot.stageId===e.stageId&&e.startSnapshot.stageIndex===e.stageIndex});function LM(i){return!Array.isArray(i)||new Set(i.map(e=>Xn(e)?e.stageId:null)).size!==i.length?!1:i.every(e=>Xn(e)&&Ci(e,["stageId","bestScore","bestRank"])&&da(e.stageId)&&Jt(e.bestScore)&&(e.bestRank===null||typeof e.bestRank=="string"&&TM.includes(e.bestRank)))}const IM=i=>Td(i,[1,rc],(e,t)=>{const n=t===1?["unlockedStageIds","clears","totalScore"]:["unlockedStageIds","clears","totalScore","records"];return!Xn(e)||!Ci(e,n)||!Array.isArray(e.unlockedStageIds)||e.unlockedStageIds.length<1||new Set(e.unlockedStageIds).size!==e.unlockedStageIds.length||!e.unlockedStageIds.every(da)||!Array.isArray(e.clears)||new Set(e.clears.map(s=>Xn(s)?s.stageId:null)).size!==e.clears.length||!e.clears.every(s=>Xn(s)&&Ci(s,["stageId","score"])&&da(s.stageId)&&Jt(s.score))?!1:Jt(e.totalScore)&&(t===1||LM(e.records))});function DM(i){return i.schemaVersion===rc?{payload:i.payload,upgraded:!1}:{payload:xM(i.payload),upgraded:!0}}class NM{#e;#t;constructor(e,t=10*1024*1024){this.#e=new xo(e,PM,t),this.#t=new xo(e,IM,t)}saveRun(e,t){return this.#e.save("runs","main",{schemaVersion:1,gameId:Sl,contentVersion:yl,updatedAt:t,payload:e})}saveProfile(e,t){return this.#t.save("profiles","main",{schemaVersion:rc,gameId:Sl,contentVersion:yl,updatedAt:t,payload:e})}loadRun(){return this.#e.load("runs","main")}loadProfile(){return this.#t.load("profiles","main")}importRun(e){return this.#e.importJson("runs","main",e)}exportRun(){return this.#e.exportJson("runs","main")}importProfile(e){return this.#t.importJson("profiles","main",e)}exportProfile(){return this.#t.exportJson("profiles","main")}}const fu=["move","select","rotate","fire","row-clear","boss-action"];class UM{step=0;get complete(){return this.step===fu.length}get expected(){return fu[this.step]??null}record(e){return e!==this.expected?!1:(this.step+=1,!0)}}class FM{constructor(e,t){this.root=e,this.actions=t,this.element.className="lesson-card",this.element.setAttribute("aria-label",D("チュートリアル")),e.querySelector(".game-shell").classList.add("practice-shell"),e.append(this.element)}root;actions;element=document.createElement("section");#e="";#t="default";setDevice(e){this.#t=e,this.#e=""}update(e){for(const n of this.root.querySelectorAll("[data-command]"))n.disabled=!e.allows(n.dataset.command);const t=`${e.step}:${e.achieved}:${e.complete}:${e.waitingForRotation}:${this.#t}`;if(t!==this.#e)if(this.#e=t,this.element.classList.toggle("is-complete",e.complete),e.complete)this.element.innerHTML=`<p class="lesson-count">${D("チュートリアル完了")}</p><h2>${D("準備できました！")}</h2><p>${D("次は、流れるコースへ。覚えた操作で道をひらきましょう。")}</p><ul><li>${D("ブロックに触れるとシールドが1つ減ります。被弾後は2秒間無敵です。")}</li><li>${D("コースは徐々に加速します。シールドが0になるとゲームオーバーです。")}</li><li>${Ln("lesson-boss",this.#t)}</li></ul><div class="lesson-actions"></div>`,this.element.querySelector(".lesson-actions").append(Rt(D("コースを選ぶ"),this.actions.play,"primary"),Rt(D("タイトルへ戻る"),this.actions.exit));else{const n=Ln("lesson-pad-hint",this.#t);this.element.innerHTML=`<p class="lesson-count">${D`練習 ${e.step+1} / ${Hn.length}`}<span>${D("シールドは減りません")}</span></p><h2>${D(e.lesson.title)}</h2><p class="lesson-instruction" role="status"></p><p class="lesson-tip">${xc(e.step,"tip",this.#t)}</p>${n?`<p class="lesson-tip">${n}</p>`:""}<div class="lesson-actions"></div>`,this.element.querySelector(".lesson-instruction").textContent=e.achieved?D("できました！ 次の練習へ進みましょう。"):e.waitingForRotation?Ln("lesson-waiting",this.#t):xc(e.step,"instruction",this.#t);const s=Rt(e.step===Hn.length-1?D("練習を完了"):D("次へ →"),this.actions.next,"primary");s.disabled=!e.achieved,this.element.querySelector(".lesson-actions").append(s,Rt(D("やり直す"),this.actions.retry),Rt(D("終了"),this.actions.exit))}}}const An={worlds:5,worldTicks:2040,fadeTicks:90,cardDim:.55};class OM{#e=0;#t=null;#n=!1;get total(){return An.worlds*An.worldTicks}tick(){this.#e+=1,this.#t===null&&this.#e>=this.total&&(this.#t=this.#e)}skip(){return this.#t!==null?!1:(this.#t=this.#e,!0)}confirm(){return this.#t===null||this.#n||this.#e-this.#t<Xt.grace?null:(this.#n=!0,"title")}frame(){if(this.#t!==null)return{world:An.worlds-1,progress:1,dim:An.cardDim,credits:1,card:!0};const e=Math.min(An.worlds-1,Math.floor(this.#e/An.worldTicks)),t=this.#e-e*An.worldTicks,n=Math.min(t,An.worldTicks-t);return{world:e,progress:t/An.worldTicks,dim:Math.max(0,1-n/An.fadeTicks),credits:this.#e/this.total,card:!1}}}class BM{constructor(e,t){this.make=e,this.drop=t}make;drop;#e=null;#t=null;get index(){return this.#e}get current(){return this.#t}show(e){if(this.#e===e&&this.#t!==null)return this.#t;const t=this.make(e),n=this.#t;return this.#e=e,this.#t=t,n!==null&&this.drop(n),t}clear(){const e=this.#t;this.#e=null,this.#t=null,e!==null&&this.drop(e)}}function kM(i){return i.replace(/^(stage|boss|ending)__/,"").replace(/\.mp3$/i,"").replace(/_/g," ")}function zM(i,e){const t=[...i.stage,...i.boss?[i.boss]:[],...i.ending?[i.ending]:[]];return[{heading:D("ブロック・ブレイカーコースター"),lines:[]},{heading:D("コース"),lines:e.map(n=>`${n.id} ${n.label} — ${n.boss}`)},{heading:D("音楽"),lines:t.map(n=>kM(n.name))},{heading:D("使用技術"),lines:["Three.js","Web Audio API"]},{heading:D("制作"),lines:["ASURA WORKS"]}]}function VM(i){return[{label:D("最終コースのスコア"),value:i?Tl(i.score):"—"},{label:D("ランク"),value:i?.rank??"—"}]}function HM(i,e){return i.cameraShake&&!e}class GM{constructor(e,t,n,s,r={},a){this.canvas=e,this.context=t,this.preferences=n,this.onState=s,this.hooks=r,this.#a=new BM(a??(o=>this.#c(o)),o=>o.dispose())}canvas;context;preferences;onState;hooks;#e=null;#t=0;#n=0;#i=!0;#s=new OM;#a;load(){this.#e=new cd({canvas:this.canvas,context:this.context,antialias:!0}),this.#e.setPixelRatio(Math.min(devicePixelRatio,1)),this.#e.outputColorSpace=Zt,this.#i=HM(this.preferences,matchMedia("(prefers-reduced-motion: reduce)").matches),this.#a.show(0),this.#l()}enter(){}exit(){}update(e){this.#s.tick();const t=this.#s.frame();this.#a.index!==t.world&&this.#a.show(t.world),this.#l()}render(){const e=this.#e,t=this.#a.current;if(!e||!t)return;const n=Math.max(1,this.canvas.clientWidth),s=Math.max(1,this.canvas.clientHeight);(n!==this.#t||s!==this.#n)&&(this.#t=n,this.#n=s,e.setSize(n,s,!1)),t.render(e,this.#s.frame().progress,n,s,this.#i)}skip(){this.#s.skip()&&this.#l()}confirm(){this.#s.confirm()&&this.hooks.onFinished?.()}dispose(){this.#a.clear(),this.#e?.dispose(),this.#e=null}#l(){const e=this.#s.frame(),t=Sn[e.world];this.onState({...e,worldLabel:`${t.id} ${ua(t.id).label}`,worldName:er[e.world].name})}#c(e){const t=new yd(e,xu(Sn[e].id).length,!1);t.prepareFlyover();const n=this.#e,s=n&&this.preferences.glow?new xd(n,t.scene,t.camera):null;return n?.compile(t.scene,t.camera),{stageIndex:e,render:(r,a,o,l,c)=>{const h=t.course.flyoverPose(a,o/l,c);t.camera.position.copy(h.position),t.camera.quaternion.copy(h.quaternion),t.camera.fov=h.fov,t.camera.aspect=o/l,t.camera.updateProjectionMatrix(),s?(s.setSize(o,l),s.render()):r.render(t.scene,t.camera)},dispose:()=>{s?.dispose(),t.dispose()}}}}function Dt(i,e=""){const t=document.createElement(i);return e&&(t.className=e),t}function WM(i,e){i.replaceChildren();const t=Dt("section","ending-overlay");t.setAttribute("aria-label",D("エンディング"));const n=Dt("div","ending-shade"),s=Dt("p","ending-world"),r=Dt("div","ending-credits"),a=Dt("div","ending-roll");for(const m of e.credits){const S=Dt("h2",m.lines.length===0?"ending-title":"");S.textContent=m.heading,a.append(S,...m.lines.map(g=>{const p=Dt("p");return p.textContent=g,p}))}r.append(a);const o=Dt("button","ending-skip");o.type="button";const l=Dt("small");l.dataset.label="ending-skip",o.append(D("スキップ"),l);const c=Dt("section","ending-card");c.hidden=!0;const h=Dt("h1");h.textContent=D("全コース制覇");const f=Dt("p");f.textContent=D("5つのコースをすべて走り抜けました。");const u=Dt("dl");for(const m of VM(e.clear)){const S=Dt("div"),g=Dt("dt"),p=Dt("dd");g.textContent=m.label,p.textContent=m.value,S.append(g,p),u.append(S)}const d=Dt("button","primary");return d.type="button",d.textContent=D("タイトルへ"),c.append(h,f,u,d),t.append(n,s,r,o,c),i.append(t),o.addEventListener("click",m=>{m.stopPropagation(),e.onSkip()}),d.addEventListener("click",m=>{m.stopPropagation(),e.onTitle()}),t.addEventListener("click",()=>{c.hidden&&e.onSkip()}),o.focus(),{update(m){const S=String(Math.round(m.dim*100)/100);n.style.opacity!==S&&(n.style.opacity=S);const g=m.card?"":D`${m.worldLabel}・${D(m.worldName)}`;s.textContent!==g&&(s.textContent=g),a.style.transform=`translateY(calc(100dvh * ${1-m.credits} - 100% * ${m.credits}))`;const p=m.card&&c.hidden;c.hidden=!m.card,r.hidden=m.card,o.hidden=m.card;const M=!document.activeElement||document.activeElement===document.body;p||m.card&&M?d.focus():!m.card&&M&&o.focus()}}}Ud(Nd(location.pathname));const bl=document.querySelector("#app"),ac=document.querySelector("#game-canvas");if(!bl||!ac)throw new Error("起動用DOMが見つかりません。");const pu=ac.getContext("webgl2",{antialias:!0});pu?XM(bl,ac,pu):mp(bl);async function XM(i,e,t){const n=new fp,s=new pp,r=new kd({}),a=new up(X=>s.isCurrent(X),r),o=new Gd,l=new Wd(o),c=new rp("block-shooter"),h=new xo(c,lp("block-shooter","1")),f=new NM(c),u=await h.load("settings","block-shooter").catch(()=>({envelope:null})),d=u.envelope?cp(u.envelope):null;let m=d?.payload??sp;const S=(await f.loadProfile().catch(()=>({envelope:null}))).envelope,g=S?DM(S):null;let p=g?.payload??vM(),M=(await f.loadRun().catch(()=>({envelope:null}))).envelope?.payload??po(Date.now()>>>0,p),E=g?.upgraded?f.saveProfile(p,Date.now()):Promise.resolve();o.setVolumes(m.volumes),d?.upgraded&&le();let x=null,T=null,w=null,P=null,_=null,b=null,C=null,R,N=null,k=!1,Y=null,B=null;const V=new Vf(se,De),H=new UM;let J=(()=>{try{return localStorage.getItem("block-shooter-tutorial-v2")!=="complete"}catch{return!0}})();const ee=new Ep,ie=new ip({maxSteps:15,update:X=>{K.update(performance.now());for(const ae of ee.drain(performance.now()))T?.command(ae);a.update(X)},overload:X=>{if(n.state==="ENDING"){ie.start();return}console.warn(`Game paused after frame backlog: ${Math.round(X*1e3)}ms`),Z("overload")}}),re=new Lf(X=>{const ae=Tp(X,{state:n.state,practice:!!R,panelFocused:k,practiceComplete:!!R?.complete,cardOpen:he()});ae==="pause"?Z("user"):ae==="resume"?j():ae==="panel-toggle"?Ne(!k):ae==="menu"?V.handle(X.action):ae==="product"&&ee.change(X.action,X.phase,X.time)},()=>performance.now(),X=>Z(X)),xe=new If(re,window,Ea),Le=new Of,at=new Ff(re,window,X=>Le.usePad(X)),qe=new Lp(()=>Pp(Le.device==="gamepad",Le.padIndex,navigator.getGamepads?.()??[]));qe.enabled=m.controller.rumble;const K=new Dp(e,re,ee,()=>n.state==="PLAY"&&(P?.phase==="ROAD"||P?.phase==="BOSS"),window,X=>T?.lookVertical(X));function he(){return n.state==="PLAY"&&!!P?.finale?.visible}function se(){return document.querySelector("dialog[open]")??document.querySelector(".pause-overlay")??(he()?i.querySelector(".finale-card"):null)??(k||R?.complete?i.querySelector(".lesson-card"):i)}function De(){const X=document.querySelector("dialog[open]");if(X){X.close();return}if(k){Ne(!1);return}if(he()){T?.backFinale();return}if(n.state==="PAUSE"){j();return}if(n.state==="SELECT"){Ze();return}n.state==="ERROR"&&W()}function Ne(X){k=X&&N!==null,re.releaseAll(),ee.releaseAll(),k?V.focusFirst():document.activeElement?.blur?.()}function Pe(){Le.device==="gamepad"&&V.focusFirst()}function tt(){K.reset(),o.stopMusic(),e.classList.remove("playing","practicing","previewing"),R=void 0,N=null,ee.releaseAll();const X=()=>{le()};gp(i,{audioState:o.state,volumes:m.volumes,onStart:()=>{ze()},onTutorial:()=>{mt()},onRetryAudio:()=>{o.retry().then(tt)},effects:m.effects,onVolume:(ae,I)=>{const oe={...m.volumes,[ae]:I};m={...m,volumes:o.setVolumes(oe)},X()},onEffect:(ae,I)=>{m={...m,effects:{...m.effects,[ae]:I}},X()},controller:m.controller,onRumble:ae=>{m={...m,controller:{rumble:ae}},qe.enabled=ae,X()}}),Gr(i,Le.device),Pe()}async function ze(){const X=await o.unlock();n.transition("SELECT")&&(M.phase==="complete"&&(p=du(p),M=po(Date.now()>>>0,p)),Qe(),X||$())}function Qe(){const X=ua(M.stageId);vp(i,()=>{Ye()},M.stageId,X.label,()=>Ze()),Pe()}function Ze(){n.transition("TITLE")&&tt()}async function Ye(){n.transition("LOADING")&&await _t()}async function mt(){await o.unlock(),!(!n.transition("SELECT")||!n.transition("LOADING"))&&(R=new Qf,await _t())}function gt(X=!1){if(!(!R||n.state!=="PLAY")){if(K.reset(),re.releaseAll(),ee.releaseAll(),X?R.retry():R.next(),R.complete){J=!1;try{localStorage.setItem("block-shooter-tutorial-v2","complete")}catch{}}N?.update(R),Ne(!1)}}async function St(X){!R||n.state!=="PLAY"||!n.transition("PAUSE")||(k=!1,K.reset(),re.releaseAll(),ee.releaseAll(),ie.pause("user"),await de(),X&&await ze())}async function _t(X={}){o.stopMusic(),C=null,_=Yd(gs,b),b=_??b,xp(i),o.state==="failed"&&$();const ae=s.next();try{const I=new _M(e,t,R?"B01":M.stageId,R?1:M.stageSeed,R?{shield:3,inventory:[],skillPoints:0}:{shield:M.shield,inventory:M.inventory,skillPoints:M.skillPoints},ne=>{P?.phase!==ne.phase&&(K.reset(),re.releaseAll(),ee.releaseAll()),ee.setRoadMode(ne.phase==="ROAD"),e.classList.toggle("previewing",ne.phase==="PREVIEW"),P=ne,ht(ne.phase),w?.update(ne),R&&N?.update(R)},ne=>{o.playCue(ne);const pe=Cp(ne);pe&&qe.play(pe)},(ne,pe)=>Ft(ne,pe),ne=>U(ne),R,m.effects,()=>Le.device,{onFinished:ne=>{Ke(ne)},previousBest:R?null:p.records.find(ne=>ne.stageId===M.stageId)?.bestScore??null,skipPreview:X.skipPreview??!1});if(!await a.activate(I,ae)||!n.transition("PLAY"))return;e.classList.add("playing"),e.classList.toggle("practicing",!!R),T=I;const Q={left:"left",right:"right","select-previous":"up","soft-drop":"down","rotate-left":"a","rotate-right":"b",fire:"confirm",hold:"hold",item1:"item1",item2:"item2"};w=new Np(i,(ne,pe,te)=>{const be=Q[ne];be&&n.state==="PLAY"&&re.change(be,pe,te,`touch:${ne}`,"pointer")},()=>Z("user"),()=>{n.state==="PLAY"&&I.skipPreview()},()=>{n.state==="PLAY"&&I.skipCutscene()},ne=>{n.state==="PLAY"&&(ne==="primary"?I.confirmFinale():I.backFinale())}),w.setDevice(Le.device),P&&w.update(P),P&&ht(P.phase),R?(N=new FM(i,{next:()=>gt(),retry:()=>gt(!0),exit:()=>{St(!1)},play:()=>{St(!0)}}),N.setDevice(Le.device),N.update(R)):J&&ut(),o.playCue("phase"),o.state==="failed"&&$(),a.render(0),ie.start(),Me=performance.now()}catch{o.stopMusic(),n.state==="LOADING"&&n.transition("ERROR"),Sp(i,{onRetry:()=>{O()},onTitle:()=>{W()}}),Pe(),o.state==="failed"&&$()}}function ht(X){if(n.state!=="PLAY")return;const ae=X==="VICTORY"||X==="DEFEAT"?"QUIET":X==="BOSS"||X==="BRIEFING"?"BOSS":"ROAD";if(C===ae)return;C=ae;const I=ae==="QUIET"?null:ae==="BOSS"?gs.boss?.url??null:_;I?o.playMusic(I):o.stopMusic()}function ut(){const X=H.expected;X&&w?.showTutorial(H.step,Ln(`tutorial-${X}`,Le.device))}function U(X){if(!(R||!J||n.state!=="PLAY"||!H.record(X))){if(!H.complete){ut();return}J=!1;try{localStorage.setItem("block-shooter-tutorial-v2","complete")}catch{}w?.finishTutorial()}}function Ft(X,ae){if(R||n.state!=="PLAY")return;const I={...M,shield:ae.shield,inventory:ae.inventory,skillPoints:ae.skillPoints};X==="player"&&I.stageId==="B05"&&(B={score:ae.score,rank:ae.rank});const oe=MM(yM(I),120);({run:M,profile:p}=bM(oe,p,X,ae.score,ae.rank)),{run:M,profile:p}=wM(M,p),M.phase==="complete"&&(p=du(p),M=po(Date.now()>>>0,p)),E=Promise.all([f.saveProfile(p,Date.now()),f.saveRun(M,Date.now())])}async function Ke(X){if(!(R||n.state!=="PLAY")&&(await E.catch(()=>{}),n.state==="PLAY")){if(X==="ending"){await A();return}if(n.transition("RESULT")){if(ie.pause("user"),K.reset(),re.releaseAll(),ee.releaseAll(),e.classList.remove("playing","previewing"),s.next(),await a.clear(),T=null,w=null,P=null,X==="retry"){n.transition("LOADING")&&await _t({skipPreview:!0});return}n.transition("SELECT")&&Qe()}}}async function A(){if(!n.transition("ENDING"))return;K.reset(),re.releaseAll(),ee.releaseAll(),e.classList.remove("playing","practicing","previewing");const X=s.next();await a.clear(),T=null,w=null,P=null,C=null,o.stopMusic();const ae=zM(gs,Sn.map(oe=>{const Q=ua(oe.id);return{id:oe.id,label:Q.label,boss:Q.bossSilhouette}})),I=WM(i,{credits:ae,clear:B,onSkip:()=>Y?.skip(),onTitle:()=>Y?.confirm()});Gr(i,Le.device);try{const oe=new GM(e,t,{glow:m.effects.glow,cameraShake:m.effects.cameraShake},ne=>I.update(ne),{onFinished:()=>{v()}});if(!await a.activate(oe,X)||n.state!=="ENDING")return;Y=oe,gs.ending&&o.playMusic(gs.ending.url,{loop:!1}),ie.paused&&ie.start(),Me=performance.now()}catch{await v()}}async function v(){n.state!=="ENDING"||!n.transition("TITLE")||(s.next(),await a.clear(),Y=null,B=null,tt())}async function O(){Mc(n,"retry")&&await _t()}async function W(){Mc(n,"title")&&(s.next(),await a.clear(),tt())}function $(){i.querySelectorAll("[data-audio-failure]").forEach(X=>X.remove()),yp(i,()=>{o.retry().then(X=>{X&&i.querySelectorAll("[data-audio-failure]").forEach(ae=>ae.remove())})})}async function le(){const X=hp("block-shooter","1",Date.now(),m),ae=await ap(h,"settings","block-shooter",X);ae.result.ok||!ae.exportJson||(i.querySelectorAll("[data-save-failure]").forEach(I=>I.remove()),Mp(i,ae.result.reason==="quota"?"quota":"storage",()=>ue(ae.exportJson??"")))}function ue(X){const ae=URL.createObjectURL(new Blob([X],{type:"application/json"})),I=document.createElement("a");I.href=ae,I.download="block-shooter-settings.json",I.click(),URL.revokeObjectURL(ae)}function Z(X){if(n.state!=="PLAY"||!n.transition("PAUSE"))return;k=!1,K.reset(),o.pauseMusic(),re.releaseAll(),ee.releaseAll(),ie.pause(X),w?.setPaused(!0),x=bp(()=>j(),()=>{de()});const ae={overload:D("描画が追いつかなかったため停止しました。"),blur:D("画面からフォーカスが外れたため停止しました。"),visibility:D("別のタブへ切り替わったため停止しました。"),"gamepad-disconnected":D("コントローラーが切断されました。")};ae[X]&&x.overlay.querySelector("p")?.prepend(ae[X])}function j(){n.state!=="PAUSE"||!x||(o.retry(),ie.requestResume())}async function de(){n.state!=="PAUSE"||!n.transition("TITLE")||(k=!1,s.next(),x?.overlay.remove(),x=null,await a.clear(),T=null,w=null,tt())}n.transition("TITLE"),tt();let Me=performance.now();function me(X){const ae=Math.min(.25,Math.max(0,(X-Me)/1e3));if(Me=Math.max(Me,X),at.poll(),n.state==="PLAY"){const I=Uf(at.look,ae);I!==0&&T?.lookVertical(I)}if(ie.paused&&ie.countdownRemaining>0){const I=ie.advanceCountdown(ae);x&&(x.countdown.textContent=I>0?`${Math.ceil(I)}…`:D("再開")),!ie.paused&&n.state==="PAUSE"&&n.transition("PLAY")&&(o.resumeMusic(),w?.setPaused(!1),x?.overlay.remove(),x=null)}else{const I=ie.advance(ae);a.render(I.alpha)}requestAnimationFrame(me)}requestAnimationFrame(me),window.addEventListener("keydown",X=>{go(X)||(n.state==="PLAY"&&!he()&&!_o(X)&&Ea[X.code]||n.state==="PLAY"&&he()&&X.repeat||n.state==="ENDING"&&X.repeat)&&X.preventDefault()}),window.addEventListener("keyup",X=>{go(X)||_o(X)||n.state==="PLAY"&&!he()&&Ea[X.code]&&X.preventDefault()});const fe=X=>{n.state==="PLAY"&&!X.ctrlKey&&ee.wheel(X.deltaY)&&X.preventDefault()};window.addEventListener("wheel",fe,{passive:!1}),document.addEventListener("visibilitychange",()=>{o.handleVisibility(document.hidden),document.hidden&&re.handleHidden()}),o.addEventListener("statechange",()=>{o.state==="failed"&&$(),o.state==="ready"&&i.querySelectorAll("[data-audio-failure]").forEach(X=>X.remove())}),document.documentElement.dataset.input=Le.device,Le.addEventListener("change",()=>{document.documentElement.dataset.input=Le.device,Gr(i,Le.device),w?.setDevice(Le.device),N?.setDevice(Le.device),R&&N&&N.update(R),n.state==="PLAY"&&!R&&J&&w&&ut();const X=n.state!=="PLAY"&&n.state!=="TUTORIAL"||k||!!R?.complete;Le.device==="gamepad"&&X&&V.ensureFocus()});const Ae=X=>{X.type==="pointermove"&&!X.movementX&&!X.movementY||Le.useDefault()};for(const X of["keydown","pointerdown","pointermove","wheel","touchstart"])window.addEventListener(X,Ae,{passive:!0});window.addEventListener("pagehide",()=>{K.dispose(),l.dispose(),window.removeEventListener("wheel",fe),xe.dispose(),at.dispose(),a.clear(),o.dispose()},{once:!0})}
