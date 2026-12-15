(() => {
  function openRecipe(){
    const el=document.getElementById(location.hash.slice(1));
    if(el?.tagName==='DETAILS'){el.open=true;el.scrollIntoView()}
  }
  function links(){
    document.querySelectorAll('.recipeShare').forEach(link=>{
      const recipe=link.closest('details');
      const lines=[...recipe.querySelectorAll('summary,p,li')].map(el=>el.textContent);
      lines.push('SuvarnAai · '+Store.shareURL('#'+recipe.id));
      link.href='https://wa.me/?text='+encodeURIComponent(lines.join('\n'));
    });
  }
  window.addEventListener('hashchange',openRecipe);
  window.addEventListener('translated',links);
  openRecipe();links();
})();
