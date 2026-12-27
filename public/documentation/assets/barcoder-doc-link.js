(function(){
  function currentLanguage(){
    const select=document.getElementById('app_lang');
    const allowed=['fr','en','es','zh','hi'];
    const value=select&&select.value?select.value:'fr';
    return allowed.includes(value)?value:'fr';
  }
  // Guide section of each sub-tab, by the `value` of its pill. Without an anchor,
  // a help button opens the section of the sub-tab on screen.
  const subTabSections={
    exploration:{barplot:4,alpha_div:5,venn:6,heattree:7,phylotree:8,tax_quality:9},
    analyse:{daa_ancombc:3,ordination:5,comparaison_matrices:7,cooccurrence:8,permanova_dispersion:10,clustering:11}
  };
  function currentSection(moduleName){
    const sections=subTabSections[moduleName];
    if(!sections)return null;
    const pill=Array.from(document.querySelectorAll('.nav-link.active[data-value]'))
      .find(a=>a.offsetParent!==null&&sections[a.dataset.value]);
    return pill?'section-'+sections[pill.dataset.value]:null;
  }
  function openDocs(moduleName,section,anchor){
    if(!anchor&&section!=='reference')anchor=currentSection(moduleName);
    const url=new URL('documentation/index.html',document.baseURI);
    url.searchParams.set('lang',currentLanguage());
    url.searchParams.set('module',moduleName||'openmetabar');
    url.searchParams.set('section',section==='reference'?'reference':'guide');
    if(anchor)url.searchParams.set('anchor',anchor);
    window.open(url.toString(),'_blank','noopener');
  }
  window.BarCodeRDocs={open:openDocs};
})();
