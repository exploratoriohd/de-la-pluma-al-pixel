(function(){var c=document.querySelector('.carousel');if(!c)return;
var s=c.querySelector('.slides'),n=s.children.length,i=0,t;
function go(k){i=(k+n)%n;s.style.transform='translateX(-'+i*100+'%)';}
c.querySelector('.prev').onclick=function(){go(i-1);reset()};
c.querySelector('.next').onclick=function(){go(i+1);reset()};
function reset(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){go(i+1)},6000)}
c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});reset();})();
