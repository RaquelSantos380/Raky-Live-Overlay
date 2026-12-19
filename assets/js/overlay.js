(() => {
  const config = window.RAKY_OVERLAY_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const state = {
    salesCount: Math.max(0, Number(config.salesCount) || 0),
    salesTarget: Math.max(1, Number(config.salesTarget) || 10),
    nextMilestone: Math.max(1, Number(config.salesTarget) || 10),
    unlockedUntil: 0,
    duration: Math.max(30, Number(config.gameDurationSeconds) || 300)
  };

  $("store-name").textContent = config.storeName || "RAKY PETS";
  $("live-nick").textContent = config.liveNick || "@LojinhaDaRaky";
  $("sales-target").textContent = "/ " + state.salesTarget + " pets";
  $("gift-title").textContent = config.giftTitle || "Pets para presentear";
  $("gift-description").textContent = config.giftDescription || "Brindes especiais nas rodadas do jogo";

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return m + ":" + s;
  }

  function render() {
    const count = Math.max(0, state.salesCount);
    const cycleProgress = count % state.salesTarget;
    const progress = Math.min(100, (cycleProgress / state.salesTarget) * 100);
    $("sales-count").textContent = cycleProgress;
    $("progress-fill").style.width = progress + "%";

    const unlocked = Date.now() < state.unlockedUntil;
    document.body.classList.toggle("is-unlocked", unlocked);
    if (unlocked) {
      $("goal-title").textContent = "Meta alcançada! 🎉";
      $("goal-message").textContent = "A galera liberou a brincadeira!";
      $("game-status").textContent = "JOGUINHO LIBERADO";
      $("game-title").textContent = "É hora de jogar!";
      $("game-subtitle").textContent = "Participe pelo chat da live";
      $("game-timer").textContent = formatTime(Math.ceil((state.unlockedUntil - Date.now()) / 1000));
    } else {
      $("goal-title").textContent = "Vamos liberar o joguinho!";
      $("goal-message").textContent = "Faltam " + Math.max(0, state.nextMilestone - count) + " vendas para desbloquear.";
      $("game-status").textContent = "PRÓXIMA ATRAÇÃO";
      $("game-title").textContent = "Joguinho da galera";
      $("game-subtitle").textContent = "Bateu a meta? A brincadeira começa!";
      $("game-timer").textContent = "--:--";
    }
  }

  function updateStats(data) {
    if (!data || typeof data !== "object") return;
    if (Number.isFinite(Number(data.salesCount))) {
      const nextCount = Math.max(0, Number(data.salesCount));
      if (nextCount >= state.nextMilestone && state.salesCount < state.nextMilestone) {
        state.unlockedUntil = Date.now() + state.duration * 1000;
        state.nextMilestone = (Math.floor(nextCount / state.salesTarget) + 1) * state.salesTarget;
      }
      state.salesCount = nextCount;
    }
    if (Number.isFinite(Number(data.salesTarget)) && Number(data.salesTarget) > 0) {
      state.salesTarget = Math.floor(Number(data.salesTarget));
      $("sales-target").textContent = "/ " + state.salesTarget + " pets";
    }
    render();
  }

  // Interface preparada para receber atualizações do sistema da loja em uma etapa futura.
  window.RakyOverlay = { updateStats };

  // Modo de demonstração visual: acrescente ?demo=1 ao endereço da página.
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "1") updateStats({ salesCount: state.salesTarget });

  render();
  window.setInterval(render, 500);
})();