(() => {
  const form=document.querySelector('form.find');
  const input=form.elements.q;
  const drawer=document.createElement('div');
  drawer.className='suggestions';
  drawer.hidden=true;
  drawer.id='matches';
  drawer.setAttribute('role','region');
  drawer.setAttribute('aria-label','Подходящие товары');
  form.after(drawer);
  input.setAttribute('aria-controls',drawer.id);
  const normalize=text=>text.trim().toLowerCase().replaceAll('ё','е');
  function show() {
    const term=normalize(input.value);
    drawer.replaceChildren();
    drawer.hidden=term.length<2;
    if(drawer.hidden)return;
    const matches=window.GOODS.filter(p=>normalize(p.n).includes(term)).slice(0,4);
    for (const item of matches) {
      const link=document.createElement('a');
      const image=new Image();
      image.src='img/'+item.i+'.jpg';
      image.alt='';
      link.href=item.s+'.html';
      const title=document.createElement('span');
      title.textContent=item.n;
      const price=document.createElement('b');
      price.textContent=(item.f?'от ':'') + item.p.toLocaleString('ru-RU')+' сум';
      link.append(image,title,price);
      drawer.append(link);
    }
    if(!matches.length) {
      const link=document.createElement('a');
      link.href='https://t.me/rombik_uz_admin?text='+encodeURIComponent('Здравствуйте! Подскажите, есть ли в наличии '+input.value.trim()+'?');
      link.textContent='Нет в каталоге. Спросить о наличии в Telegram ↗';
      drawer.append(link);
    }
  }
  input.addEventListener('input',show);
  input.addEventListener('focus',show);
  const parent=form.parentElement;
  parent.addEventListener('focusout',e=>{if(!parent.contains(e.relatedTarget))drawer.hidden=true});
  document.addEventListener('pointerdown',e=>{if(!parent.contains(e.target))drawer.hidden=true});
  parent.addEventListener('keydown',e=>{
    if(e.key==='Escape'){input.focus();drawer.hidden=true}
    if(e.key==='ArrowDown'&&!drawer.hidden){e.preventDefault();(document.activeElement===input?drawer.firstElementChild:document.activeElement.nextElementSibling)?.focus()}
    if(e.key==='ArrowUp'&&!drawer.hidden&&e.target!==input){e.preventDefault();(e.target.previousElementSibling||input).focus()}
  });
})();
