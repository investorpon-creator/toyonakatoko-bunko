/* 中常塾アプリ ── 画面の切り替えと中身の組み立て。
   中身はサイトと同じ /kotoba.js（一節・一言）/tayori.js（たより）/bunko/kaidan/kaidan.js（階段）/events.js（開催予定）を読む。
   ここに文章は書かない。直すのはサイト側のその四つのファイル。 */
(function(){
  /* 七十二候の表（index.html の KO と同じもの。暦を直すときは両方を揃える） */
const KO = [
  [1,5,"小寒","芹乃栄","せりすなわちさかう"],[1,10,"小寒","水泉動","しみずあたたかをふくむ"],[1,15,"小寒","雉始雊","きじはじめてなく"],
  [1,20,"大寒","款冬華","ふきのはなさく"],[1,25,"大寒","水沢腹堅","さわみずこおりつめる"],[1,30,"大寒","鶏始乳","にわとりはじめてとやにつく"],
  [2,4,"立春","東風解凍","はるかぜこおりをとく"],[2,9,"立春","黄鶯睍睆","うぐいすなく"],[2,14,"立春","魚上氷","うおこおりをいずる"],
  [2,19,"雨水","土脉潤起","つちのしょううるおいおこる"],[2,24,"雨水","霞始靆","かすみはじめてたなびく"],[3,1,"雨水","草木萌動","そうもくめばえいずる"],
  [3,6,"啓蟄","蟄虫啓戸","すごもりむしとをひらく"],[3,11,"啓蟄","桃始笑","ももはじめてさく"],[3,16,"啓蟄","菜虫化蝶","なむしちょうとなる"],
  [3,21,"春分","雀始巣","すずめはじめてすくう"],[3,26,"春分","桜始開","さくらはじめてひらく"],[3,31,"春分","雷乃発声","かみなりすなわちこえをはっす"],
  [4,5,"清明","玄鳥至","つばめきたる"],[4,10,"清明","鴻雁北","こうがんかえる"],[4,15,"清明","虹始見","にじはじめてあらわる"],
  [4,20,"穀雨","葭始生","あしはじめてしょうず"],[4,25,"穀雨","霜止出苗","しもやみてなえいずる"],[4,30,"穀雨","牡丹華","ぼたんはなさく"],
  [5,5,"立夏","蛙始鳴","かわずはじめてなく"],[5,10,"立夏","蚯蚓出","みみずいずる"],[5,15,"立夏","竹笋生","たけのこしょうず"],
  [5,21,"小満","蚕起食桑","かいこおきてくわをはむ"],[5,26,"小満","紅花栄","べにばなさかう"],[5,31,"小満","麦秋至","むぎのときいたる"],
  [6,5,"芒種","蟷螂生","かまきりしょうず"],[6,10,"芒種","腐草為螢","くされたるくさほたるとなる"],[6,16,"芒種","梅子黄","うめのみきばむ"],
  [6,21,"夏至","乃東枯","なつかれくさかるる"],[6,26,"夏至","菖蒲華","あやめはなさく"],[7,1,"夏至","半夏生","はんげしょうず"],
  [7,7,"小暑","温風至","あつかぜいたる"],[7,12,"小暑","蓮始開","はすはじめてひらく"],[7,17,"小暑","鷹乃学習","たかすなわちわざをならう"],
  [7,22,"大暑","桐始結花","きりはじめてはなをむすぶ"],[7,28,"大暑","土潤溽暑","つちうるおうてむしあつし"],[8,2,"大暑","大雨時行","たいうときどきにふる"],
  [8,7,"立秋","涼風至","すずかぜいたる"],[8,12,"立秋","寒蝉鳴","ひぐらしなく"],[8,17,"立秋","蒙霧升降","ふかききりまとう"],
  [8,23,"処暑","綿柎開","わたのはなしべひらく"],[8,28,"処暑","天地始粛","てんちはじめてさむし"],[9,2,"処暑","禾乃登","こくものすなわちみのる"],
  [9,7,"白露","草露白","くさのつゆしろし"],[9,12,"白露","鶺鴒鳴","せきれいなく"],[9,17,"白露","玄鳥去","つばめさる"],
  [9,22,"秋分","雷乃収声","かみなりすなわちこえをおさむ"],[9,27,"秋分","蟄虫坏戸","むしかくれてとをふさぐ"],[10,2,"秋分","水始涸","みずはじめてかるる"],
  [10,8,"寒露","鴻雁来","こうがんきたる"],[10,13,"寒露","菊花開","きくのはなひらく"],[10,18,"寒露","蟋蟀在戸","きりぎりすとにあり"],
  [10,23,"霜降","霜始降","しもはじめてふる"],[10,28,"霜降","霎時施","こさめときどきふる"],[11,2,"霜降","楓蔦黄","もみじつたきばむ"],
  [11,7,"立冬","山茶始開","つばきはじめてひらく"],[11,12,"立冬","地始凍","ちはじめてこおる"],[11,17,"立冬","金盞香","きんせんかさく"],
  [11,22,"小雪","虹蔵不見","にじかくれてみえず"],[11,27,"小雪","朔風払葉","きたかぜこのはをはらう"],[12,2,"小雪","橘始黄","たちばなはじめてきばむ"],
  [12,7,"大雪","閉塞成冬","そらさむくふゆとなる"],[12,12,"大雪","熊蟄穴","くまあなにこもる"],[12,16,"大雪","鱖魚群","さけのうおむらがる"],
  [12,21,"冬至","乃東生","なつかれくさしょうず"],[12,26,"冬至","麋角解","さわしかのつのおつる"],[12,31,"冬至","雪下出麦","ゆきわたりてむぎいづる"]
];
// 新着のたよりの本体は /tayori.js（＋階段の公開分 /bunko/kaidan/kaidan.js）。ここは読み込み失敗時の控え。
const TAYORI = [{d:"2026-05-25",t:"中常塾を開塾しました"}];
  const VENUE = {name:"岡崎城 二の丸能楽堂", addr:"愛知県岡崎市康生町561（岡崎公園内）"};
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const now = new Date(), y = now.getFullYear(), m = now.getMonth()+1, d = now.getDate();
  const todayISO = y+"-"+("0"+m).slice(-2)+"-"+("0"+d).slice(-2);
  const week = ["日","月","火","水","木","金","土"];
  let curIdx = KO.length-1;
  for (let i=0;i<KO.length;i++){ if (m>KO[i][0]||(m===KO[i][0]&&d>=KO[i][1])) curIdx=i; }
  const D = window.NAKATOKO_DAILY || {pool:{}, kou:[]};

  /* ── 今日の日付・暦 ── */
  $("hdDate").textContent = "令和"+(y-2018)+"年 "+m+"月"+d+"日（"+week[now.getDay()]+"）";
  $("hdKouName").textContent = KO[curIdx][2]+" ── "+KO[curIdx][3];
  $("hdKou").textContent = KO[curIdx][4];

  /* ── 一言：今日から遡って七十二候ぶん ── */
  function kouDate(idx){ const yy = idx>curIdx ? y-1 : y; return {iso: yy+"-"+("0"+KO[idx][0]).slice(-2)+"-"+("0"+KO[idx][1]).slice(-2), label: KO[idx][0]+"月"+KO[idx][1]+"日〜"}; }
  function kouItem(idx){ const p = D.kou && D.kou[idx]; const q = p && D.pool[p.q]; return {idx, kou:KO[idx], h:p?p.h:"", q:q||null, date:kouDate(idx)}; }
  const items = []; for (let i=0;i<KO.length;i++){ items.push(kouItem((curIdx-i+KO.length)%KO.length)); }
  $("hitokotoList").innerHTML = items.map(it => '<a class="row" href="#hitokoto/'+it.idx+'"><span class="row-t">'+esc(it.h ? (it.h.length>22 ? it.h.slice(0,22)+"…" : it.h) : it.kou[3])+'</span><span class="row-d">'+esc(it.kou[3])+' ・ '+esc(it.date.label)+'</span></a>').join("");
  function renderHitokoto(idx){
    const it = kouItem(idx);
    $("hitokotoDetail").innerHTML =
      '<div class="dt-head"><div class="dt-kou">'+esc(it.kou[2])+' ── '+esc(it.kou[3])+'</div><div class="dt-yomi">'+esc(it.kou[4])+' ・ '+esc(it.date.label)+'</div></div><div class="dt-body">'+
      (it.q ? '<div class="cap" style="margin-left:0;margin-right:0">一節</div><blockquote class="issetsu">'+esc(it.q.t)+'<span class="src">── '+esc(it.q.s)+'</span></blockquote>' : '')+
      (it.h ? '<div class="cap" style="margin-left:0;margin-right:0">塾主の一言</div><p class="hitokoto">'+esc(it.h)+'</p>' : '<p class="hitokoto muted">この候の一言は、まだ書かれていません。</p>')+'</div>';
  }
  const today = items[0];
  $("topHitokoto").innerHTML = (today.q ? '<blockquote class="issetsu">'+esc(today.q.t)+'<span class="src">── '+esc(today.q.s)+'</span></blockquote>' : '') + (today.h ? '<p class="hitokoto">'+esc(today.h)+'</p>' : '') + '<a class="more" href="#hitokoto/'+today.idx+'">この候の頁 ／ 前の候を読む ▸</a>';

  /* ── たより：tayori.js ＋ 階段の公開分。今日より先の日付は出さない ── */
  let list = (window.NAKATOKO_TAYORI || []).slice();
  (window.NAKATOKO_KAIDAN || []).forEach(k => { if(!k.d) return; const tt=k.t.split("──")[0].trim(); const lab=/^「/.test(tt)?tt:"「"+tt+"」"; list.push({d:k.d, t:"一節ずつの階段に"+lab+"を加えました", url:k.url}); });
  list = list.filter(t => t.d<=todayISO).sort((a,b)=> a.d<b.d?1:(a.d>b.d?-1:0));
  const fmtISO = iso => { const p=iso.split("-"); return (+p[0])+"年"+(+p[1])+"月"+(+p[2])+"日"; };
  const abs = u => /^https?:/.test(u) ? u : "https://nakatokojuku.jp"+u;
  /* 新しい印：前に「たより」を開いた日より後のたよりに「新」。初めての方には、この14日のたよりに付ける。 */
  const store = { get(k){ try{ return localStorage.getItem(k); }catch(_){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(_){} } };
  const SEEN = "nakatoko-app-tayori-seen";
  const isoShift = (iso, n) => { const p=iso.split("-"); const t=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]+n)); return t.toISOString().slice(0,10); };
  const seen = store.get(SEEN) || isoShift(todayISO, -14);
  const isNew = t => t.d > seen;
  const newMark = t => isNew(t) ? '<span class="new">新</span>' : '';
  $("tayoriList").innerHTML = list.length ? list.map((t,i) => '<a class="row" href="#tayori/'+i+'"><span class="row-t">'+newMark(t)+esc(t.t.length>40 ? t.t.slice(0,40)+"…" : t.t)+'</span><span class="row-d">'+esc(fmtISO(t.d))+'</span></a>').join("") : '<p class="muted pad">まだ、たよりはありません。</p>';
  function renderTayori(i){
    const t = list[i]; if(!t){ $("tayoriDetail").innerHTML=""; return; }
    $("tayoriDetail").innerHTML = '<div class="dt-head"><div class="dt-kou" style="font-size:1rem">たよりとお知らせ</div><div class="dt-yomi">'+esc(fmtISO(t.d))+'</div></div><div class="dt-body"><p class="hitokoto" style="margin-top:12px">'+esc(t.t)+'</p>'+(t.url ? '<p style="padding:6px 0 12px"><a class="btn" href="'+esc(abs(t.url))+'" target="_blank" rel="noopener">読む</a></p>' : '')+'</div>';
  }
  $("topTayori").innerHTML = list.slice(0,3).map((t,i) => '<a class="mini" href="#tayori/'+i+'"><span class="mini-d">'+esc(t.d.slice(5).replace("-","/"))+'</span><span>'+newMark(t)+esc(t.t.length>34 ? t.t.slice(0,34)+"…" : t.t)+'</span></a>').join("");
  const tayoriTab = document.querySelector('.tab[data-tab="tayori"]');
  function markTayoriSeen(){
    const dot = tayoriTab.querySelector(".dot"); if (dot) dot.remove();
    if (list.length && list[0].d > (store.get(SEEN)||"")) store.set(SEEN, list[0].d);
  }
  if (list.some(isNew)){ const dot=document.createElement("span"); dot.className="dot"; dot.setAttribute("aria-label","新しいたよりがあります"); tayoriTab.appendChild(dot); }

  /* ── 開催予定：events.js。会場は行に v:（会場名）addr:（住所）が無ければ二の丸能楽堂 ── */
  const up = window.nakatokoUpcoming ? window.nakatokoUpcoming() : [];
  const fmtD = iso => window.nakatokoFmtDate ? window.nakatokoFmtDate(iso, true) : iso;
  /* 地図は能楽堂は会場名で、ほかの会場は回ごとの住所（括弧書きを除く）で探す。駐車場の案内はアクセスの頁にある。 */
  const mapURL = e => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(e.v ? (e.addr ? e.addr.replace(/（[^）]*）/g,"") : e.v) : VENUE.name);
  const acts = (e, apply) => '<div class="acts">'+(apply && e.url ? '<a class="btn" href="'+esc(e.url)+'" target="_blank" rel="noopener">お申し込み</a>' : '')+
    '<a class="btn ghost" href="'+esc(mapURL(e))+'" target="_blank" rel="noopener">地図</a><a class="btn ghost" href="#access">駐車場・アクセス</a></div>';
  $("kaisaiList").innerHTML = up.length ? up.map(e => '<div class="ev"><div class="ev-d">'+esc(fmtD(e.d))+'</div><div class="ev-t">'+esc(e.t)+'</div><div class="ev-v" style="margin-bottom:0">'+esc(e.v||VENUE.name)+'<br><span class="muted">'+esc(e.addr||VENUE.addr)+'</span></div>'+acts(e, true)+'</div>').join("")
    : '<p class="muted pad">次回の日程は、決まり次第ここに掲載します。</p>';
  /* トップの「次の催し」：あと何日か・会場・地図までを一枚に */
  if (up.length){
    const e = up[0];
    const p = e.d.split("-"), days = Math.round((Date.UTC(+p[0],+p[1]-1,+p[2]) - Date.UTC(y,m-1,d)) / 86400000);
    const left = days===0 ? "本日" : days===1 ? "明日" : "あと"+days+"日";
    $("topNextCard").innerHTML = '<div class="next-top"><span class="next-d">'+esc(fmtD(e.d).replace(/^\d+年/,""))+'</span><span class="next-n">'+left+'</span></div>'+
      '<div class="next-t">'+esc(e.t)+'</div><div class="next-v">'+esc(e.v||VENUE.name)+'<br><span class="muted">'+esc(e.addr||VENUE.addr)+'</span></div>'+
      acts(e, false).replace('<div class="acts">','<div class="acts"><a class="btn" href="#kaisai">くわしく</a>');
    $("topNextWrap").hidden = false;
  }
  $("topNext").textContent = up.length ? "次回 "+fmtD(up[0].d).replace(/^\d+年/,"") : "決まり次第掲載";

  /* ── 中常日記：/blog/blog.js（日記の記事）と /blog/kiroku/feed/N.json（これまでの記録・新しい順に20件ずつ）を日付順に混ぜる。
        記事はサイトの頁を読み、本文だけを取り出してアプリの中で見せる。 ── */
  const W = "日月火水木金土";
  const nkWhen = iso => { const a=iso.slice(0,10).split("-"), dt=new Date(+a[0],+a[1]-1,+a[2]);
    return (+a[0])+"年"+(+a[1])+"月"+(+a[2])+"日（"+W[dt.getDay()]+"）"+(iso.length>10 ? " "+(+iso.slice(11,13))+":"+iso.slice(14,16) : ""); };
  const nkBlog = (window.NAKATOKO_BLOG||[]).filter(p => !p.draft && p.d && p.d<=todayISO).sort((a,b)=> a.d<b.d?1:(a.d>b.d?-1:0));
  const nk = {items:[], bi:0, page:0, pages:null, busy:false, started:false};
  const nkHref = p => "#nikki"+p.url;
  const nkTitle = p => p.t || (p.ex||"").replace(/\s+/g," ").slice(0,30) || nkWhen(p.d.slice(0,10)).replace(/（.）$/,"")+"の記録";
  const nkRow = p => '<a class="row" href="'+esc(nkHref(p))+'"><span class="row-t">'+esc(nkTitle(p).length>40 ? nkTitle(p).slice(0,40)+"…" : nkTitle(p))+(p.ph?'<span class="nk-ph">写真</span>':'')+'</span><span class="row-d">'+esc(nkWhen(p.d))+(p.src?' ・ '+esc(p.src):'')+(p.tag?' ・ '+esc(p.tag):'')+'</span></a>';
  function nkFlush(until){ const out=[]; while (nk.bi<nkBlog.length && (until==null || nkBlog[nk.bi].d>=until.slice(0,10))) out.push(nkBlog[nk.bi++]); return out; }
  function nkShow(){
    $("nikkiList").innerHTML = nk.items.length ? nk.items.map(nkRow).join("") : '<p class="muted pad">まだ、日記はありません。</p>';
    $("topNikki").innerHTML = nk.items.length ? nk.items.slice(0,3).map(p => '<a class="mini" href="'+esc(nkHref(p))+'"><span class="mini-d">'+esc(p.d.slice(5,10).replace("-","/"))+'</span><span>'+esc(nkTitle(p).length>34 ? nkTitle(p).slice(0,34)+"…" : nkTitle(p))+'</span></a>').join("") : '<p class="muted pad" style="font-size:.84rem">いまは読み込めませんでした。</p>';
    $("nikkiMore").hidden = nk.pages!==null && nk.page>=nk.pages && nk.bi>=nkBlog.length;
    $("nikkiMore").disabled = nk.busy;
  }
  function nkNext(){
    if (nk.busy) return;
    if (nk.pages!==null && nk.page>=nk.pages){ nk.items.push(...nkFlush(null)); nkShow(); return; }
    nk.busy = true; nkShow();
    fetch("/blog/kiroku/feed/"+(nk.page+1)+".json").then(r => r.json()).then(list => {
      nk.page++; list.forEach(it => { nk.items.push(...nkFlush(it.d), it); });
    }).catch(() => { nk.items.push(...nkFlush(null)); nk.pages = nk.page; }).then(() => { nk.busy=false; nkShow(); });
  }
  function nkStart(){
    if (nk.started) return; nk.started = true;
    fetch("/blog/kiroku/feed/info.json").then(r => r.json()).then(i => { nk.pages = i.pages; nkNext(); })
      .catch(() => { nk.pages = 0; nk.items = nkFlush(null); nkShow(); });
  }
  $("nikkiMore").addEventListener("click", nkNext);
  let nkReq = 0;
  function renderNikki(path){
    const box = $("nikkiDetail"), my = ++nkReq;
    if (!/^\/blog\/[\w\/.-]*$/.test(path)){ box.innerHTML = '<p class="muted pad">この記事は見つかりませんでした。</p>'; return; }
    const site = "https://nakatokojuku.jp"+path;
    box.innerHTML = '<p class="muted pad">読み込んでいます…</p>';
    fetch(path).then(r => { if(!r.ok) throw 0; return r.text(); }).then(html => {
      if (my!==nkReq) return;
      const doc = new DOMParser().parseFromString(html, "text/html");
      const base = location.origin+path;
      const h1 = doc.querySelector(".page-head h1, h1");
      const time = doc.querySelector(".kp-meta time, time");
      const src = doc.querySelector(".kp-meta .src");
      const body = doc.querySelector("section.kp") || doc.querySelector("article") || doc.querySelector("main");
      if (!body) throw 0;
      body.querySelectorAll("script,style,.kp-meta,.kp-share,.kp-pn,nav,form,iframe").forEach(n => n.remove());
      body.querySelectorAll("[src]").forEach(n => n.setAttribute("src", new URL(n.getAttribute("src"), base).href));
      body.querySelectorAll("a[href]").forEach(a => {
        const u = new URL(a.getAttribute("href"), base);
        if (u.origin===location.origin && /^\/blog\//.test(u.pathname) && !/\.(jpe?g|png|gif|webp)$/i.test(u.pathname)){ a.setAttribute("href", "#nikki"+u.pathname); a.removeAttribute("target"); }
        else { a.setAttribute("href", u.origin===location.origin ? "https://nakatokojuku.jp"+u.pathname+u.hash : u.href); a.setAttribute("target","_blank"); a.setAttribute("rel","noopener"); }
      });
      body.querySelectorAll("img").forEach(i => { i.setAttribute("loading","lazy"); i.removeAttribute("width"); i.removeAttribute("height"); });
      const pn = [...doc.querySelectorAll(".kp-pn a:not(.mid)")].map(a => ({u:new URL(a.getAttribute("href"), base).pathname, t:a.textContent.replace(/^←\s*|\s*→$/g,"").trim(), nx:/→\s*$/.test(a.textContent)}));
      const prev = pn.find(x => !x.nx), next = pn.find(x => x.nx);
      box.innerHTML = '<div class="dt-head"><div class="dt-yomi" style="margin:0 0 6px">中常日記'+(src?' ・ '+esc(src.textContent):'')+'</div><div class="dt-kou" style="font-size:1.12rem;line-height:1.15;letter-spacing:.04em">'+esc(h1 ? h1.textContent : "中常日記")+'</div>'+
        (time ? '<div class="dt-yomi">'+esc(time.getAttribute("datetime") ? nkWhen(time.getAttribute("datetime")) : time.textContent)+'</div>' : '')+'</div>'+
        '<div class="nk-art">'+body.innerHTML+'</div>'+
        '<p style="padding:0 20px 10px"><a class="btn ghost" href="'+esc(site)+'" target="_blank" rel="noopener">サイトで開く・共有する</a></p>'+
        ((prev||next) ? '<div class="nk-pn">'+(prev ? '<a href="#nikki'+esc(prev.u)+'"><small>‹ 前の日</small>'+esc(prev.t)+'</a>' : '')+(next ? '<a class="nx" href="#nikki'+esc(next.u)+'"><small>次の日 ›</small>'+esc(next.t)+'</a>' : '')+'</div>' : '');
    }).catch(() => {
      if (my!==nkReq) return;
      box.innerHTML = '<p class="muted pad">いまは読み込めませんでした（圏外のときは、前に開いた記事だけ読めます）。</p><p class="pad"><a class="btn ghost" href="'+esc(site)+'" target="_blank" rel="noopener">サイトで開く</a></p>';
    });
  }
  nkStart();

  /* ── 画面の切り替え（#top #hitokoto #hitokoto/12 #tayori #tayori/0 #nikki #nikki/blog/… #kaisai #menu #access #howto #privacy） ── */
  const views = ["top","hitokoto","hitokotoDetail","tayori","tayoriDetail","nikki","nikkiDetail","kaisai","menu","access","howto","privacy"];
  function route(){
    const raw = (location.hash||"#top").slice(1);
    const h = raw.split("/"); let v = h[0]||"top";
    if (v==="nikki" && h.length>1 && h[1]!==""){ renderNikki(decodeURI(raw.slice(5))); v="nikkiDetail"; }
    if (v==="hitokoto" && h[1]!==undefined){ renderHitokoto(+h[1]); v="hitokotoDetail"; }
    if (v==="tayori" && h[1]!==undefined){ renderTayori(+h[1]); v="tayoriDetail"; }
    if (v==="tayori" || v==="tayoriDetail") markTayoriSeen();
    if (!views.includes(v)) v="top";
    views.forEach(id => { const el=$("v-"+id); if(el) el.hidden = (id!==v); });
    const tab = {top:"top",hitokoto:"hitokoto",hitokotoDetail:"hitokoto",tayori:"tayori",tayoriDetail:"tayori",kaisai:"top",nikki:"top",nikkiDetail:"top"}[v] || "menu";
    document.querySelectorAll(".tab").forEach(a => a.classList.toggle("on", a.dataset.tab===tab));
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange", route); route();
  document.querySelectorAll(".back").forEach(b => b.addEventListener("click", e => { e.preventDefault(); if (history.length>1) history.back(); else location.hash = b.getAttribute("href"); }));

  /* ── ホーム画面に追加の案内：すでにアプリとして開いていれば出さない ── */
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;
  if (standalone) document.body.classList.add("standalone");
  /* サービスワーカー：sw.js はブラウザの控えを使わずに毎回確かめる。新しい版に入れ替わったら下に知らせを出す。 */
  if ("serviceWorker" in navigator && (location.protocol==="https:" || location.hostname==="localhost")){
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController) $("toast").hidden = false; });
    $("toastBtn").addEventListener("click", () => location.reload());
    navigator.serviceWorker.register("/app/sw.js", {updateViaCache: "none"}).then(r => {
      document.addEventListener("visibilitychange", () => { if (document.visibilityState==="visible") r.update().catch(()=>{}); });
    }).catch(()=>{});
  }
})();
