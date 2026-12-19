(() => {
 const config=window.RAKY_OVERLAY_CONFIG||{},$=id=>document.getElementById(id);
 const target=Math.max(1,Number(config.salesTarget)||10),duration=Math.max(30,Number(config.gameDurationSeconds)||300);
 const questions=[
  {hint:"Sou famoso pelo meu chifre mágico e posso ser de várias cores.",answer:"Unicórnio"},
  {hint:"Tenho uma juba e sou conhecido como o rei dos animais.",answer:"Leão"},
  {hint:"Sou uma tartaruga e posso ser um pet lendário.",answer:"Tartaruga"},
  {hint:"Sou um dragão clássico, com asas e aparência de réptil.",answer:"Dragão"},
  {hint:"Sou pequenininho, tenho orelhas grandes e adoro cenouras.",answer:"Coelho"}
 ];
 const state={salesCount:0,salesTarget:target,nextMilestone:target,unlockedUntil:0,duration,gameStartedAt:0};
 $("store-name").textContent=config.storeName||"RAKY PETS";$("live-nick").textContent=config.liveNick||"@LojinhaDaRaky";
 $("sales-target").textContent="/ "+target+" pets";$("gift-title").textContent=config.giftTitle||"Pets para presentear";
 $("gift-description").textContent=config.giftDescription||"Brindes especiais nas rodadas do jogo";
 const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");
 function startGame(){const now=Date.now();state.unlockedUntil=now+state.duration*1000;state.gameStartedAt=now;$("quiz-card").hidden=false;$("game-icon").textContent="🎉";}
 function render(){
  const count=state.salesCount,progress=count%state.salesTarget,now=Date.now(),active=now<state.unlockedUntil;
  $("sales-count").textContent=progress;$("progress-fill").style.width=(progress/state.salesTarget*100)+"%";
  document.body.classList.toggle("is-unlocked",active);$("quiz-card").hidden=!active;
  $("goal-title").textContent=active?"Meta alcançada! 🎉":"Vamos liberar o joguinho!";
  $("goal-message").textContent=active?"A galera liberou a brincadeira!":"Faltam "+Math.max(0,state.nextMilestone-count)+" vendas para desbloquear.";
  if(!active){$("game-status").textContent="PRÓXIMA ATRAÇÃO";$("game-title").textContent="Adivinhe o pet misterioso!";$("game-subtitle").textContent="A cada 10 pets vendidos, 5 min de diversão.";$("game-timer").textContent="--:--";$("game-icon").textContent="🎮";return;}
  const elapsed=Math.floor((now-state.gameStartedAt)/1000),round=Math.min(4,Math.floor(elapsed/60)),within=elapsed%60,q=questions[round];
  $("game-status").textContent="JOGUINHO LIBERADO";$("game-title").textContent="Adivinhe o pet misterioso!";
  $("game-subtitle").textContent="Quem acertar no chat pode ganhar um mimo!";$("game-timer").textContent=fmt(Math.ceil((state.unlockedUntil-now)/1000));
  $("quiz-round").textContent="RODADA "+(round+1)+" DE 5";$("quiz-question").textContent="Qual pet sou eu?";
  $("quiz-hint").textContent="Dica: "+q.hint;$("quiz-answer").hidden=within<45;$("quiz-answer-text").textContent=q.answer;
 }
 function updateStats(data){
  if(!data||typeof data!=="object")return;
  if(Number.isFinite(Number(data.salesCount))){const n=Math.max(0,Math.floor(Number(data.salesCount)));
   if(n>=state.nextMilestone&&state.salesCount<state.nextMilestone){startGame();state.nextMilestone=(Math.floor(n/state.salesTarget)+1)*state.salesTarget;}
   state.salesCount=n;
  }
  if(Number.isFinite(Number(data.salesTarget))&&Number(data.salesTarget)>0){state.salesTarget=Math.floor(Number(data.salesTarget));$("sales-target").textContent="/ "+state.salesTarget+" pets";}
  render();
 }
 window.RakyOverlay={updateStats,startDemo:()=>updateStats({salesCount:state.nextMilestone})};
 if(new URLSearchParams(location.search).get("demo")==="1")window.RakyOverlay.startDemo();
 render();setInterval(render,500);
})();