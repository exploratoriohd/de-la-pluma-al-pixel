/* Modo claro/oscuro.
   Recuerda la elección (localStorage; en local, si el navegador no lo comparte entre archivos, usa window.name
   dentro de la misma pestaña). Si no hay elección, sigue la preferencia del sistema. */
(function(){
  var K='dlpap-tema', d=document.documentElement, t=null, re=/dlpap-tema=(claro|oscuro)/;
  try{ t=localStorage.getItem(K); }catch(e){}
  if(t!=='claro'&&t!=='oscuro'){ var m=re.exec(window.name||''); t=m?m[1]:null; }
  if(!t) t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'oscuro':'claro';
  d.setAttribute('data-tema',t);
  function guarda(v){
    try{ localStorage.setItem(K,v); }catch(e){}
    window.name=(window.name||'').replace(/dlpap-tema=(claro|oscuro);?/,'')+K+'='+v+';';
  }
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.querySelector('.tema'); if(!b) return;
    function pinta(){ var o=d.getAttribute('data-tema')==='oscuro'; b.querySelector('.ico').textContent=o?'☀':'☾'; b.querySelector('.txt').textContent=o?'Modo claro':'Modo oscuro'; }
    pinta();
    b.addEventListener('click',function(){
      var n=d.getAttribute('data-tema')==='oscuro'?'claro':'oscuro';
      d.setAttribute('data-tema',n); guarda(n); pinta();
    });
  });
})();
