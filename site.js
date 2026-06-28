function toggleTheme(){var h=document.documentElement,dark=h.classList.contains('dark')||(!h.classList.contains('light')&&matchMedia('(prefers-color-scheme:dark)').matches);h.classList.remove('dark','light');var n=dark?'light':'dark';h.classList.add(n);localStorage.setItem('theme',n)}
function closeNav(){var h=document.querySelector('.nav');if(h){h.classList.remove('nav-open');var b=h.querySelector('.nav-burger');if(b)b.setAttribute('aria-expanded','false')}}
function toggleNav(btn){var h=btn.closest('header');var o=h.classList.toggle('nav-open');btn.setAttribute('aria-expanded',String(o))}
