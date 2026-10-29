# The Black Sanctum — Windows offline, sem executável próprio


## Revisão visual: interiores fechados

As salas 8 a 24 e as três variações de estado foram refeitas: **20 imagens substituídas**. Mosteiro, corredores, capela do órgão, câmara do círculo, passagens, cripta, sótão, estúdio e aprisionamento são agora ambientes fechados, sem janelas, céu, neve ou vistas externas. Arcos e portas levam somente a outros interiores. A iluminação vem de tochas, velas, lamparinas ou do efeito mágico previsto para o ambiente.

As sete cenas iniciais de montanha e cabana foram preservadas. A descrição da pequena sala também foi corrigida para não mencionar uma janela. Os pontos das animações de chama foram recalibrados para as novas imagens.

A variação de vitória permanece dentro da câmara fechada: o alívio é mostrado pela luz das velas e pela mudança de atmosfera, sem paisagem ou luz solar externa.

O jogo continua sendo a edição **sem EXE e sem servidor**. Extraia o ZIP e abra JOGAR.html. Para manter o caminho dos salvamentos locais, você pode atualizar os arquivos na mesma pasta da edição offline anterior; guarde uma cópia JSON da partida antes de substituir a pasta ou mudar sua localização.

GALERIA-INTERIORES.jpg mostra todos os ambientes atualizados. ARTE-INTERIORES.json registra as imagens substituídas; ARTE-PROMPTS.json contém os prompts usados com a ferramenta integrada image_gen.

## Abrir o jogo

1. Extraia todo o ZIP para uma pasta normal do computador.
2. Abra **JOGAR.html** no Microsoft Edge ou no Google Chrome.
3. Clique em **Iniciar exploração**.

Se o Windows não abrir no navegador, clique com o botão direito em JOGAR.html e escolha **Abrir com → Microsoft Edge**. Mantenha as pastas e arquivos extraídos juntos. F11 alterna tela cheia; F2 mostra/oculta os painéis.

Esta edição substitui o lançador anterior por uma apresentação local em HTML, CSS e JavaScript. Não contém EXE, DLL, instalador, BAT, CMD, PowerShell, serviço ou servidor local. Não abre portas de rede, não inicia outros programas e não precisa de internet. O JavaScript do jogo é legível, sem minificação ou carregamento de código externo. A política do documento bloqueia conexões de rede.

## Sobre o bloqueio do Norton

A distribuição anterior continha um executável próprio não assinado. Esse arquivo não acompanha esta edição e não é necessário para jogar. O usuário informou Norton Antivirus, mas o nome específico da detecção e o Alert ID não foram fornecidos; portanto, a causa exata não foi confirmada e não declaramos que houve um falso positivo.

Não houve teste com o mecanismo de análise do Norton. A nova edição foi validada funcionalmente no navegador, não certificada pelo fabricante do antivírus. Nenhum arquivo foi enviado a Norton, VirusTotal ou outros serviços de análise. Não foram alteradas configurações do antivírus nem criadas exclusões.

Para uma revisão do executável anterior, o canal oficial da Norton solicita o nome da detecção e o Alert ID: https://support.norton.com/sp/en/us/home/current/solutions/kb20090410134005EN . A revisão pela Norton é um procedimento separado e não foi realizada nesta entrega.

Use o pacote atual sem depender da restauração do executável em quarentena.

## O que foi preservado

- A exploração por comandos, os enigmas e o inventário de cinco objetos.
- Os 23 locais exploráveis e a sala 24 de aprisionamento.
- As 27 imagens de alta resolução, incluindo caixão aberto, sótão após a oferta ao guardião e vitória.
- Neve, poeira, névoa, brasas, iluminação oscilante e movimento de câmera.
- Música adaptativa por ambiente, com tensão crescente conforme os eventos do jogo.
- Controles de volume, modo cinematográfico, animações e texto ampliado.

## Salvar, continuar e importar

**Salvar** e F5 gravam a partida no armazenamento do navegador. **Carregar** e F9 restauram a partida manual desse mesmo navegador. O jogo também mantém um salvamento automático; a opção **Continuar a última partida** aparece na abertura quando ele está disponível.

Os dados ficam no perfil do navegador. Use o mesmo navegador, perfil e localização da pasta para continuar. Janela privativa, limpeza de dados do navegador, mudança de pasta ou políticas que bloqueiam armazenamento local podem impedir a persistência. Guarde uma cópia JSON das partidas importantes.

Para obter uma cópia independente:

1. Abra **⚙ → Exportar cópia da partida**.
2. Use **Baixar arquivo JSON**, ou **Copiar texto**.
3. Ao copiar, você pode colar no Bloco de Notas e salvar como `PARTIDA.json`, em UTF-8.

Se o navegador cancelar o download, a cópia em texto permanece disponível no painel. O teste automatizado validou esse JSON e a importação; o download de arquivos do navegador foi cancelado pelo ambiente de testes e não é contado como validado.

Para restaurar a cópia, use **⚙ → Importar partida (.json)** e selecione o arquivo. O jogo só lê o arquivo escolhido por você.

### Partidas da edição anterior

Os arquivos antigos podem estar em:

```text
%LOCALAPPDATA%\BlackSanctumWindows\
```

Use Importar partida para selecionar `save.json` (manual) ou `auto.json` (automático). O formato da história foi preservado. Não é preciso executar o programa antigo para importar esses arquivos.

## Controles principais

- `OLHAR`, `AJUDA`, `INVENTARIO`.
- `N S E W U D` ou `IR NORTE`, `IR LESTE`, etc. `L` é LOOK.
- `PEGAR objeto`, `LARGAR objeto`, `EXAMINAR objeto`.
- `GO DOOR`, `GO STAIRS`, `GO MIRROR`, e os demais comandos clássicos.
- `M` + ENTER ou botão ♫: música.
- ↑ / ↓ no campo de entrada: histórico.
- F5: salvar; F9: carregar; F2: modo cinematográfico; F11: tela cheia.

O áudio começa após o clique para iniciar. Os comandos aceitam acentos e são normalizados pelo parser. O limite é de 32 caracteres. Veja SOLUCAO.md e ROTEIRO.txt para a solução completa.

## Validação desta edição

O arquivo JOGAR.html foi aberto por **file://**, sem servidor ou executável do jogo, no Chromium Headless Shell 151:

- Roteiro de 230 comandos até a vitória; 24 salas visitadas.
- Salvamento local e restauração pela interface.
- JSON de cópia exibido, validado e importado por seletor de arquivos.
- Continuação da partida após recarregar a página.
- Sinal de áudio não nulo; animação próxima de 60 quadros/s no teste.
- Nenhuma requisição HTTP/HTTPS e nenhum erro de JavaScript registrados.

O relatório detalhado está em VALIDACAO.json. Desempenho pode variar por computador.

## Fontes e créditos

`game.js` contém os módulos reunidos estaticamente em closures legíveis. `fontes/` contém os módulos separados para revisão. Metadados antes carregados por HTTP agora estão incluídos no próprio JavaScript. As imagens ficam em `assets/scenes/`.

Créditos originais: Bob Withers e Stephen O'Dea / Mark Data Products. As licenças MIT dos componentes Z80 acompanham `licencas/`. As imagens foram geradas anteriormente para a edição Windows e mantidas nesta revisão; a música é sintetizada localmente pelo Web Audio.
