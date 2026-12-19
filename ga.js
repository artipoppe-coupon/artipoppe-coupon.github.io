// 計測の設定はこのファイルだけで行う。GA_ID が空のあいだは何も送らない。
// Cookie を使わない設定（client_storage:'none'）なので、EU の閲覧者にも同意バナーを出さずに数えられる。
// 数えるもの: ページの閲覧（page_view）と、公式ストアへ進むボタンのクリック（cta_click）。どの面かは URL の最初の階層（ig / x / en / de / ko など）で分かる。
(function () {
  var GA_ID = "G-TBFC61MN2X";
  if (!GA_ID) return;
  // 面 = URL の最初の階層（ig / x / en / de / ko …）＋ ?s=媒体（ig / yt / pin / x / th / naver）。例: en_ig
  // 2026-12-20: 直下のページ（/）は検索用の入口。面の名前は search
  var surface = location.pathname.split('/')[1] || 'search';
  var m = /[?&]s=([a-z]{1,8})/.exec(location.search);
  if (m) surface = surface + '_' + m[1];
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID, { client_storage: 'none', content_group: surface, surface: surface });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.cta');
    if (!a) return;
    // 2026-12-14: content_group をクリックにも付ける（付けないと GA4 の「コンテンツ グループ」でクリックが (not set) になり、媒体別に分けられない）
    gtag('event', 'cta_click', { surface: surface, content_group: surface, cta_id: a.id || '', transport_type: 'beacon' });
  }, true);
})();
