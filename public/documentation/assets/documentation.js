(function(){
  const root=document.documentElement;
  const saved=localStorage.getItem('barcoder-doc-theme');
  const initial=saved||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');
  root.dataset.theme=initial;

  const themeBtn=document.getElementById('theme-toggle');
  if(themeBtn){
    themeBtn.addEventListener('click',()=>{
      const next=root.dataset.theme==='dark'?'light':'dark';
      root.dataset.theme=next;
      localStorage.setItem('barcoder-doc-theme',next);
    });
  }

  const back=document.getElementById('back-to-app');
  if(back){
    back.addEventListener('click',()=>{
      const code=document.body.dataset.lang||'en';
      location.href=code==='en'?'/':'/'+code;
    });
  }

  const lang=document.body.dataset.lang||'fr';
  const moduleName=document.body.dataset.module||'openmetabar';
  localStorage.setItem('barcoder-doc-lang',lang);
  const select=document.getElementById('language-select');
  if(select){
    select.addEventListener('change',()=>{
      const page=document.body.dataset.kind==='reference'?(moduleName==='analyse'?'references-techniques.html':'references-techniques.html'):'guides-methodologiques.html';
      const anchor=location.hash;
      localStorage.setItem('barcoder-doc-lang',select.value);
      location.href='../../'+select.value+'/'+moduleName+'/'+page+anchor;
    });
  }

  const tocLinks=[...document.querySelectorAll('.toc a')];

  const input=document.getElementById('doc-search');
  const article=document.querySelector('.doc-article');
  const empty=document.getElementById('search-empty');
  if(input&&article){
    const blocks=[...article.querySelectorAll('h2')].map(h=>{
      const nodes=[h];
      let n=h.nextElementSibling;
      while(n&&n.tagName!=='H2'){
        nodes.push(n);
        n=n.nextElementSibling;
      }
      return {h,nodes,text:nodes.map(x=>x.innerText||'').join(' ').toLowerCase(),show:true};
    });
    // Links each entry of the right-hand outline to its section, so that both are
    // hidden together when the page is filtered.
    const ownerOf=target=>target?blocks.find(b=>b.h===target||b.nodes.some(n=>n===target||n.contains(target))):null;
    const linkOwner=tocLinks.map(a=>ownerOf(document.getElementById(a.hash.slice(1))));
    const apply=()=>{
      const q=input.value.trim().toLowerCase();
      let visible=0;
      blocks.forEach(block=>{
        const show=!q||block.text.includes(q);
        block.show=show;
        block.nodes.forEach(node=>node.classList.toggle('search-hidden',!show));
        block.h.classList.toggle('search-match',show&&!!q);
        if(show) visible++;
      });
      tocLinks.forEach((a,i)=>{
        const owner=linkOwner[i];
        a.classList.toggle('search-hidden',!!q&&!!owner&&!owner.show);
      });
      if(empty) empty.hidden=visible>0;
    };
    input.addEventListener('input',apply);
    document.addEventListener('keydown',event=>{
      if(event.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){
        event.preventDefault();
        input.focus();
      }
    });
  }

  const heads=tocLinks.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
  if('IntersectionObserver' in window&&heads.length){
    const observer=new IntersectionObserver(entries=>{
      entries.filter(entry=>entry.isIntersecting).forEach(entry=>{
        tocLinks.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));
      });
    },{rootMargin:'-80px 0px -70% 0px'});
    heads.forEach(h=>observer.observe(h));
  }
})();
