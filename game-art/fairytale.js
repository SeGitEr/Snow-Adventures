(function fairytale(){
  let seq=0, lastPhrase="", originalArt=art, originalScreen=screen, originalHome=home, originalGallery=gallery, originalEarned=earned, originalSay=say, originalStop=stopVoice;
  names.elsa="Снежная принцесса";names.skye="Розовая лётчица";names.chase="Синий спасатель";names.winter="Снежный щенок";
  const guideNames={elsa:"Снежная принцесса",skye:"Лётчица Лея",chase:"Спасатель Рэй",winter:"Щенок Снежок"};
  const guideMap={count:"chase",math:"elsa",letters:"skye",alphabet:"skye",paint:"elsa",shapes:"winter",memory:"chase",colors:"skye",rewards:"elsa"};
  const guideText={count:"Помоги мне сосчитать сокровища!",math:"Решим снежный пример вместе!",letters:"Найдём волшебную букву!",alphabet:"Повторяй буквы вместе со мной!",paint:"Давай подарим миру краски!",shapes:"Найдём нужную фигуру!",memory:"Помоги щенкам найти пары!",colors:"Выбери цвет для волшебства!",rewards:"Посмотри, сколько звёздочек мы собрали!"};
  function portrait(id,extra=""){return `<span class="fairy-portrait ${id} ${extra}" role="img" aria-label="${guideNames[id]||''}"></span>`}
  function landscape(){
    const uid="land"+(++seq);
    const trees=[[-5,29,1.3],[39,48,.85],[88,54,.65],[268,50,.78],[303,29,1.25],[335,18,1.45]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 72V107" stroke="#667b9e" stroke-width="5"/><path d="M0 0L-18 33H-10L-27 56H-15L-34 83H34L15 56H27L10 33H18Z" fill="#326b92"/><path d="M0 0L-18 33Q-7 36 0 25Q8 36 18 33ZM-10 33L-27 56Q-10 61 0 49Q10 61 27 56ZM-15 56L-34 83Q-12 87 0 73Q12 87 34 83Z" fill="#d9f7ff"/></g>`).join("");
    return `<svg class="fairy-land" viewBox="0 0 340 145" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${uid}sky" x2="0" y2="1"><stop stop-color="#253c93"/><stop offset=".65" stop-color="#7295e9"/><stop offset="1" stop-color="#b9e7fa"/></linearGradient><linearGradient id="${uid}snow" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#b8d5f3"/></linearGradient><linearGradient id="${uid}aurora"><stop stop-color="#7df9d2" stop-opacity=".05"/><stop offset=".45" stop-color="#72eecb" stop-opacity=".7"/><stop offset="1" stop-color="#d3a6ff" stop-opacity=".05"/></linearGradient></defs><rect width="340" height="145" fill="url(#${uid}sky)"/><circle cx="257" cy="27" r="13" fill="#fff4cc"/><path d="M-20 45Q60-22 135 22T360 6L360 24Q250 65 139 39T-20 64Z" fill="url(#${uid}aurora)"/><g fill="#f3fbff"><circle cx="61" cy="18" r="1.5"/><circle cx="118" cy="13" r="1"/><circle cx="184" cy="31" r="1.5"/><circle cx="308" cy="10" r="1"/><circle cx="217" cy="9" r="1.5"/></g><path d="M0 100L58 29 106 88 157 39 230 104 285 40 340 95V145H0Z" fill="#7298c6"/><path d="M34 59L58 29 82 59 59 50 49 62ZM134 64L157 39 182 67 156 56ZM262 66L285 40 309 67 285 56Z" fill="#e6f4ff"/><path d="M0 112Q68 83 145 104T340 99V145H0Z" fill="#d2e8fa"/><g transform="translate(214 37)" stroke="#aac4ed" stroke-width="1"><path d="M0 55V31L9 18 18 31V55M19 55V20L30 0 41 20V55M42 55V34L50 20 58 34V55Z" fill="#b5ecff"/><path d="M-2 31L9 14 20 31M16 20L30-4 44 20M40 34L50 15 60 34" fill="#bfa9f3"/><path d="M25 55V42Q30 34 35 42V55M5 38H13V46H5ZM46 40H54V48H46Z" fill="#fff0b0"/></g><g transform="translate(43 75)"><path d="M0 18H42V49H0Z" fill="#966a62"/><path d="M-6 20L21 0 48 20Z" fill="#f3faff" stroke="#d4e6f4" stroke-width="3"/><path d="M7 25h10v12H7ZM26 25h10v12H26Z" fill="#ffda87"/><path d="M19 34h8v15h-8Z" fill="#6b4c6e"/></g>${trees}<path d="M0 129Q84 106 164 129T340 119V145H0Z" fill="url(#${uid}snow)"/><path d="M0 139Q85 129 135 141T340 131" stroke="#a9cbea" stroke-width="2" fill="none"/></svg>`;
  }
  function flakes(){return `<span class="fairy-flakes" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i style="left:${7+i*14}%;animation-delay:-${i*.83}s;animation-duration:${4+i%3}s">${i%2?"·":"❄"}</i>`).join("")}</span>`}
  function guide(id){
    const friend=id==="elsa"?"winter":id==="skye"?"chase":"skye";
    return `<div class="fairy-stage stage-${id}">${landscape()}${flakes()}<button type="button" class="fairy-guide" aria-label="Повтори подсказку">${portrait(id)}<span class="fairy-bubble"><b>${guideNames[id]}</b><span class="fairy-words">${guideText[mode]||"Давай играть!"}</span></span></button><span class="fairy-play" aria-hidden="true">${portrait(friend)}<span class="fairy-snowball">❄</span></span><span class="fairy-spark" aria-hidden="true">✦ ⭐ ✦</span></div>`;
  }
  function cheer(){
    const panel=main.querySelector(".fairy-stage");if(!panel)return;
    panel.classList.remove("celebrating");void panel.offsetWidth;panel.classList.add("celebrating");
  }
  screen=function(title,sub,inner){
    lastPhrase="";
    originalScreen(title,sub,inner);
    const id=guideMap[mode];
    if(!id)return;
    const subEl=main.querySelector(".sub");subEl.insertAdjacentHTML("afterend",guide(id));
    main.querySelector(".fairy-guide").onclick=()=>{if(lastPhrase)say(lastPhrase);else chime();cheer()};
  };
  earned=function(m){originalEarned(m);cheer();const words=main.querySelector(".fairy-words");if(words)words.textContent="Молодец! Лови звёздочку!"};
  stopVoice=function(){originalStop();try{if(window.SnowVoice)window.SnowVoice.stop()}catch(e){}};
  say=function(s){
    lastPhrase=s;const words=main.querySelector(".fairy-words");if(words)words.textContent=s;
    if(!data.sound)return;
    stopVoice();
    const nums=["ноль","один","два","три","четыре","пять","шесть","семь","восемь","девять","десять"];
    const spoken=s.replace(/\b(?:10|[0-9])\b/g,n=>nums[Number(n)]);
    try{if(window.SnowVoice&&window.SnowVoice.speak(spoken))return}catch(e){}
    try{let v=('speechSynthesis' in window)?speechSynthesis.getVoices().find(v=>/^ru/i.test(v.lang)&&v.localService):null;if(v){let u=new SpeechSynthesisUtterance(spoken);u.lang="ru-RU";u.rate=.86;u.voice=v;speechSynthesis.speak(u);return}}catch(e){}
    originalSay(s);
  };
  // Closed shapes keep tap-to-fill colouring functional.
  art=function(id,outline=false){
    if(!["elsa","skye","chase","winter"].includes(id))return originalArt(id,outline);
    let b="",c=x=>outline?"#fff":x;
    const path=(d,f,k)=>`<path ${outline&&k?`data-part="${k}" role="button" tabindex="0" aria-label="Раскрасить деталь"`:""} d="${d}" fill="${c(f)}" stroke="#394a70" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>`;
    const ellipse=(x,y,r,t,f,k)=>`<ellipse ${outline&&k?`data-part="${k}" role="button" tabindex="0" aria-label="Раскрасить деталь"`:""} cx="${x}" cy="${y}" rx="${r}" ry="${t}" fill="${c(f)}" stroke="#394a70" stroke-width="2.1"/>`;
    const line=(d,stroke="#394a70",w=2)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
    const eye=(x,y,iris="#62a9dc")=>`<g pointer-events="none"><ellipse cx="${x}" cy="${y}" rx="9" ry="12" fill="#fff" stroke="#394a70" stroke-width="1.8"/><ellipse cx="${x+1}" cy="${y+1}" rx="6.1" ry="8.5" fill="${outline?"#c5c5c5":iris}"/><ellipse cx="${x+1}" cy="${y+2}" rx="3.7" ry="5.6" fill="#29344d"/><circle cx="${x-1}" cy="${y-3}" r="2.6" fill="#fff"/></g>`;
    const flake=(x,y,r)=>`<g transform="translate(${x} ${y})" stroke="${outline?"#8390a9":"#f8ffff"}" stroke-width="1.7" stroke-linecap="round" pointer-events="none"><path d="M-${r} 0H${r}M0-${r}V${r}M-${r*.72}-${r*.72}L${r*.72} ${r*.72}M-${r*.72} ${r*.72}L${r*.72}-${r*.72}"/></g>`;
    if(id==="elsa"){
      b+=path("M81 118Q42 145 26 205Q65 229 111 219Q158 229 194 205Q179 150 138 118Z","#bfeafc","cape");
      b+=path("M88 127Q80 157 63 212Q109 231 157 212Q140 160 132 127Z","#6ab9ec","dress");
      b+=path("M88 119Q70 115 56 136L33 152Q25 157 31 164Q36 171 45 166L73 154 92 139Z","#a7def7","leftsleeve");
      b+=path("M132 118Q151 116 165 136L187 148Q194 153 190 161Q185 168 177 164L149 151 130 140Z","#a7def7","rightsleeve");
      b+=ellipse(31,162,9,8,"#ffd9c6","hand1");b+=ellipse(190,157,9,8,"#ffd9c6","hand2");
      b+=path("M99 100V123Q110 135 122 123V100Z","#ffd9c6","neck");
      b+=path("M67 52Q67 11 109 10Q154 10 155 56L148 104Q145 127 129 135L89 131Q65 115 66 82Z","#f3efff","hairback");
      b+=ellipse(110,69,39,43,"#ffe0ce","face");
      b+=path("M71 64Q62 29 88 16Q116 3 139 22Q155 35 150 67Q138 53 131 37Q120 56 96 53Q83 56 71 64Z","#fff8e9","hair");
      b+=path("M145 85Q159 94 148 105Q164 116 151 129Q164 142 151 153Q163 167 144 183Q133 175 133 165Q121 151 136 141Q123 129 136 118Q124 105 145 85Z","#f0e9fb","braid");
      b+=path("M91 22L89 9 101 15 110 2 120 15 132 9 130 23Z","#c0edfa","crown");
      b+=path("M110 8L115 15 110 21 105 15Z","#75baf2","gem");
      b+=line("M84 55Q92 50 99 54M122 54Q130 50 137 55");
      b+=eye(93,68)+eye(127,68);
      b+=`<g pointer-events="none" fill="${outline?"#ddd":"#f8adbc"}"><ellipse cx="83" cy="84" rx="6" ry="3"/><ellipse cx="137" cy="84" rx="6" ry="3"/></g>`;
      b+=line("M107 80q3 3 6 0","#b37d79",1.3)+line("M99 90Q110 102 121 90","#a45b72",2.4);
      b+=path("M88 124Q110 135 132 124L128 151Q111 157 91 151Z","#9ce5f6","bodice");
      b+=path("M91 151Q111 159 128 151L130 158Q110 165 90 158Z","#c5a6ed","belt");
      b+=flake(108,186,12)+flake(72,200,7)+flake(144,200,7);
    }else{
      const pink=id==="skye", winter=id==="winter", coat=pink?"#e987c0":winter?"#6acbc9":"#6597ed", trim=pink?"#c05ca2":winter?"#448fb7":"#3f68b8", fur=pink?"#d99d6c":winter?"#aebbdc":"#b77b51", muzzle=winter?"#f4f8ff":"#ffe9c7", eyeColor=pink?"#9369bf":winter?"#529ac8":"#805b43";
      b+=path("M154 166Q182 133 195 151Q205 173 177 190L153 185Z",fur,"tail");
      b+=ellipse(110,169,50,42,coat,"uniform");
      b+=ellipse(74,203,23,13,fur,"paw1")+ellipse(146,203,23,13,fur,"paw2");
      b+=path("M61 60Q36 41 35 74Q23 113 48 139Q63 149 76 121L83 74Z",fur,"ear1");
      b+=path("M151 64Q177 35 187 68Q198 104 177 137Q158 148 145 122L139 73Z",fur,"ear2");
      b+=ellipse(110,101,55,49,fur,"head");
      b+=path("M69 94Q84 82 98 99Q110 91 122 99Q138 82 152 94Q153 127 131 140Q110 152 89 140Q67 130 69 94Z",muzzle,"muzzle");
      b+=eye(90,100,eyeColor)+eye(130,100,eyeColor);
      b+=`<path d="M101 117Q110 112 119 117Q119 125 110 128Q101 125 101 117Z" fill="#394a70" pointer-events="none"/><circle cx="106" cy="118" r="1.7" fill="#fff" pointer-events="none"/>`;
      b+=line("M110 128V132M98 133Q110 146 122 133");
      if(pink){
        b+=path("M63 77Q54 32 110 26Q166 32 158 77L146 84H74Z",coat,"helmet");
        b+=ellipse(88,58,22,17,trim,"goggle1")+ellipse(132,58,22,17,trim,"goggle2");
        b+=ellipse(88,58,15,11,"#d4f5ff","lens1")+ellipse(132,58,15,11,"#d4f5ff","lens2");
        b+=line("M109 58h2",trim,5);
      }else if(winter){
        b+=path("M63 76Q62 35 110 29Q157 35 157 76L144 84H77Z",coat,"helmet");
        b+=ellipse(110,26,12,10,"#f0fcff","pom");
        b+=path("M64 72Q110 65 156 72L154 86Q110 92 66 86Z","#f0fcff","visor");b+=flake(110,54,10);
      }else{
        b+=path("M65 70L72 39Q110 18 148 39L155 70Z",coat,"hat");
        b+=path("M60 70Q110 60 160 70L148 84Q110 90 72 84Z",trim,"visor");
        b+=path("M110 35L122 42 119 55 110 61 101 55 98 42Z","#ffe097","badge");
        b+=line("M106 47h8m-4-4v8");
      }
      b+=path("M78 147Q110 158 142 147L141 160Q110 171 79 160Z",trim,"collar");
      b+=path("M110 157L123 165 119 180 110 186 101 180 97 165Z","#ffe29b","tag");
      b+=line("M104 171h12m-6-6v12",trim,2);
      b+=line("M65 204h5m8 0h5m54 0h5m8 0h5","#5e5672",1.4);
    }
    return `<svg viewBox="0 0 220 230" xmlns="http://www.w3.org/2000/svg" aria-label="${names[id]}">${b}</svg>`;
  };
  gallery=function(){
    originalGallery();
    main.querySelectorAll("[data-paint]").forEach(b=>{const id=b.dataset.paint;if(guideNames[id]){const svg=b.querySelector("svg");if(svg)svg.outerHTML=portrait(id,"gallery-portrait")}});
  };
  home=function(){
    setMode("home");lastPhrase="";
    main.innerHTML=`<div class="fairy-home">${landscape()}${flakes()}<div class="fairy-title"><span>❄ ВОЛШЕБНАЯ СТРАНА ❄</span><h1>Снежные<br>приключения</h1><p>Учись, играй и собирай звёздочки!</p></div><div class="fairy-team">${["elsa","skye","winter","chase"].map(id=>`<button class="fairy-home-friend" data-friend="${id}" aria-label="${guideNames[id]}">${portrait(id)}<span>✦</span></button>`).join("")}</div></div><h2 class="section-title fairy-section">Выбирай приключение</h2><div class="tiles fairy-tiles">${modes.map((m,i)=>`<button class="tile t${i}" data-mode="${m[0]}"><span class="pic ${m[0]==="letters"||m[0]==="math"?"abc":""}">${m[1]}</span>${portrait(guideMap[m[0]]||"winter","tile-friend")}<span><strong>${m[2]}</strong><small>${m[3]}</small></span></button>`).join("")}</div>`;
    main.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>openMode(b.dataset.mode));
    main.querySelectorAll("[data-friend]").forEach(b=>b.onclick=()=>{chime();b.classList.remove("friend-jump");void b.offsetWidth;b.classList.add("friend-jump")});
  };
})();
