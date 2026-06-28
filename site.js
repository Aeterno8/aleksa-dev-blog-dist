function toggleTheme(){var h=document.documentElement,dark=h.classList.contains('dark')||(!h.classList.contains('light')&&matchMedia('(prefers-color-scheme:dark)').matches);h.classList.remove('dark','light');var n=dark?'light':'dark';h.classList.add(n);localStorage.setItem('theme',n)}
function closeNav(){var h=document.querySelector('.nav');if(h){h.classList.remove('nav-open');var b=h.querySelector('.nav-burger');if(b)b.setAttribute('aria-expanded','false')}}
document.addEventListener('DOMContentLoaded',function(){
  var tb=document.querySelector('.theme-btn');if(tb)tb.addEventListener('click',toggleTheme);
  var burger=document.querySelector('.nav-burger');
  if(burger)burger.addEventListener('click',function(){var nav=this.closest('header');var o=nav.classList.toggle('nav-open');this.setAttribute('aria-expanded',String(o));});
  document.querySelectorAll('.nav-links a').forEach(function(a){a.addEventListener('click',closeNav);});
});
