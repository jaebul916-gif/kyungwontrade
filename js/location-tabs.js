/* 찾아오시는 길 — 국내·해외 바로가기 필 (index.html · en.html 공용)
   링크 이동은 페이지의 기존 a[href^="#"] 스크롤(Lenis) 처리를 그대로 쓰고,
   여기서는 스크롤 위치에 따라 현재 그룹을 aria-current 로 표시만 한다. */
(function () {
  var links = [].slice.call(document.querySelectorAll('.lo-tabs a[href^="#"]'));
  if (!links.length) return;
  var dom = document.getElementById('loc-domestic');
  var ovs = document.getElementById('loc-overseas');
  var sec = document.getElementById('location');
  if (!dom || !ovs) return;

  function update() {
    var active = 'loc-domestic';
    if (ovs.getBoundingClientRect().top < innerHeight * 0.5) active = 'loc-overseas';
    if (sec) {
      var r = sec.getBoundingClientRect();
      /* 찾아오시는 길 섹션이 화면 밖이면 기본(국내) 표시 */
      if (r.bottom < innerHeight * 0.15 || r.top > innerHeight * 0.85) active = 'loc-domestic';
    }
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  var queued = false;
  addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();
