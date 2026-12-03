// 兰姐海鲜 · 交互
// 注意：不做「初始隐藏 + 滚动淡入」那种写法，避免 JS 失效时内容空白。

// 1. 滚动时导航变实底
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. 移动端菜单
const toggle = document.getElementById('navToggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
    });
  });
}

// 3. 首屏背景元素的轻微视差（纯装饰，失败不影响任何内容）
const orb1 = document.querySelector('.orb-1');
const orb2 = document.querySelector('.orb-2');
if (orb1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        orb1.style.transform = `translateY(${y * 0.12}px)`;
        orb2.style.transform = `translateY(${y * -0.07}px)`;
      }
      ticking = false;
    });
  }, { passive: true });
}
