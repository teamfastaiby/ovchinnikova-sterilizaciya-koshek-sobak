(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    $$(".rv").forEach(function(el){ io.observe(el); });
  } else { $$(".rv").forEach(function(el){ el.classList.add("in"); }); }

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){ bg.addEventListener("click",function(){
    var on=nav.classList.toggle("on"); bg.classList.toggle("on",on);
  });
    $$(".nav a").forEach(function(a){ a.addEventListener("click",function(){ nav.classList.remove("on"); bg.classList.remove("on"); }); });
  }

  $$(".fq__q").forEach(function(q){
    q.addEventListener("click",function(){ q.parentNode.classList.toggle("on"); });
  });

  /* переключатель «что входит» */
  var tabs=$$(".inc__tabs button");
  if(tabs.length){
    var DATA={
      oper:{t:"Операция целиком",d:"Цена «всё включено»: операция, анестезия и расходные материалы — одной суммой, без отдельных доплат по ходу.",l:["Стоимость обсуждаем до операции","Без «доплатите за наркоз»","Один понятный счёт"]},
      shov:{t:"Косметический шов",d:"Аккуратный шов, который после заживления почти не заметен. Для владельца это ещё и проще: меньше ухода за местом операции.",l:["Малый доступ","Уход обсудим при выписке","Когда снимать — скажем на приёме"]},
      podhod:{t:"Индивидуальный подход",d:"Возраст, вес, состояние и характер питомца — от этого зависит и подготовка, и сама операция. Универсальных решений не предлагаем.",l:["Смотрим питомца перед операцией","Подготовку обсуждаем при записи","Отвечаем на вопросы до, а не после"]}
    };
    var card=$("#incCard");
    function render(k){
      var d=DATA[k]; if(!d||!card) return;
      card.innerHTML='<h3>'+d.t+'</h3><p>'+d.d+'</p><ul class="ul">'+d.l.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';
    }
    tabs.forEach(function(b){
      b.addEventListener("click",function(){
        tabs.forEach(function(x){ x.classList.remove("on"); });
        b.classList.add("on"); render(b.getAttribute("data-k"));
      });
    });
    render("oper");
  }
})();
