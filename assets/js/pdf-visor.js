/* Visor de PDF incrustado.
   - En la web (http/https): PDF.js incluido en assets/js/pdfjs/ (funciona sin internet externo y en celulares).
   - Abierto en local con doble clic (file://): visor propio del navegador, porque PDF.js no puede leer archivos locales.
   - Si PDF.js falla por otra razón: también visor del navegador. */
(function(){
  var box=document.querySelector('.pdf-viewer'); if(!box) return;
  var src=box.getAttribute('data-src');
  var base=document.currentScript.src.replace(/pdf-visor\.js.*$/,'')+'pdfjs/';
  Array.prototype.forEach.call(document.querySelectorAll('a[data-pdf]'),function(a){a.href=src;});
  function nativo(){ box.innerHTML='<iframe src="'+src+'" title="Documento PDF del protocolo"></iframe>'; }
  function aviso(){
    box.innerHTML='<p class="pdf-msg">No se encontró el documento. Archivo buscado: <code></code>. Verifica que exista en esa ruta, con ese nombre exacto (distingue mayúsculas y tildes).</p>';
    box.querySelector('code').textContent=decodeURI(src);
  }
  if(location.protocol==='file:') return nativo();
  var listo=false, t=setTimeout(function(){ if(!listo) nativo(); },12000);
  var s=document.createElement('script'); s.src=base+'pdf.min.js';
  s.onerror=function(){ clearTimeout(t); nativo(); };
  s.onload=function(){
    var lib=window.pdfjsLib||window['pdfjs-dist/build/pdf']; if(!lib){ clearTimeout(t); return nativo(); }
    lib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.js';
    lib.getDocument(src).promise.then(function(pdf){
      listo=true; clearTimeout(t); box.innerHTML=''; var chain=Promise.resolve();
      for(let n=1;n<=pdf.numPages;n++){
        let c=document.createElement('canvas'); c.setAttribute('role','img'); c.setAttribute('aria-label','Página '+n+' de '+pdf.numPages); box.appendChild(c);
        chain=chain.then(function(){return pdf.getPage(n);}).then(function(page){
          var w=box.clientWidth-24, b=page.getViewport({scale:1}), sc=(w/b.width)*(window.devicePixelRatio||1), v=page.getViewport({scale:sc});
          c.width=v.width; c.height=v.height;
          return page.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
        });
      }
      return chain;
    }).catch(function(e){ clearTimeout(t); if(e&&e.name==='MissingPDFException') aviso(); else nativo(); });
  };
  document.head.appendChild(s);
})();
