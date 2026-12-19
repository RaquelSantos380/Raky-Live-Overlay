# Raky Live Overlay

Overlay vertical 9:16 para TikTok LIVE Studio, com fundo transparente e área central livre para o gameplay de Adopt Me.

## Recursos implementados
- Identidade Raky Pets, meta visual e progresso de vendas.
- A cada 10 vendas contadas na sessão, libera automaticamente um jogo de 5 minutos.
- Jogo "Adivinhe o pet misterioso": cinco rodadas de dicas; a resposta aparece após 45 segundos.
- Público participa respondendo no chat. A anfitriã escolhe o ganhador e entrega um mimo.
- Área central livre para não cobrir o Adopt Me.
- Demonstração visual com `?demo=1`.

## Teste
Abra a página publicada acrescentando `?demo=1` ao endereço para simular a meta e ver o jogo. Recarregue para reiniciar a demonstração.

## Integração de vendas
O contador inicia em zero e ainda precisa ser ligado a uma sessão real de live. O total histórico de pedidos entregues não é usado para desbloquear o jogo.

## Segurança
Nunca coloque chaves secretas ou service-role keys no código do navegador.
