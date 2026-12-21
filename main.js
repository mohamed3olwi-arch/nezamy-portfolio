(function(){
  var lb=document.getElementById('lb'),lbi=document.getElementById('lbi');
  document.querySelectorAll('.sh').forEach(function(f){
    f.addEventListener('click',function(){
      var img=f.querySelector('img');
      lbi.src=img.currentSrc||img.src; lbi.alt=img.alt;
      lb.classList.add('on'); document.body.style.overflow='hidden';
    });
  });
  function close(){lb.classList.remove('on');document.body.style.overflow='';}
  lb.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});

  var b=document.getElementById('burger'),links=document.getElementById('links');
  if(b){b.addEventListener('click',function(){links.classList.toggle('open');});}
  if(links){links.addEventListener('click',function(e){if(e.target.tagName==='A')links.classList.remove('open');});}

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  } else {document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});}
})();
