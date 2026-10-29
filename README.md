# BSANCTUM_PC

Adaptação independente de **The Black Sanctum** para Windows 11, com apresentação gráfica em alta resolução, ambientes animados e música sombria adaptativa.

## Jogar

Baixe o pacote completo em **Releases**, extraia todo o ZIP e abra **TheBlackSanctum.exe**. O lançador abre o jogo offline no navegador padrão. Mantenha `assets`, `JOGAR.html`, `game.js` e `style.css` ao lado do executável. Também é possível abrir `JOGAR.html` diretamente.

O EXE usa .NET Framework 4.x e não possui assinatura digital. Não há servidor, downloads durante o jogo ou instalação. Não foi validado pelo Norton.

## Recursos

- 24 ambientes, incluindo a sala de aprisionamento, e três variações de estado.
- Mosteiro, corredores e criptas fechados, sem janelas ou vistas externas.
- Nuvens em movimento, árvores ao vento, chamas oscilantes e espelhos cintilantes.
- Monge com rosto oculto que aparece nos avisos reais da história.
- Música sintetizada localmente, com tensão que acompanha os eventos.
- Comandos em português e inglês, salvamentos locais e exportação/importação JSON.

Use **F2** para observar o cenário sem painéis e **F11** para tela cheia. O controle de animações está nas configurações. Os salvamentos dependem do navegador e da localização da pasta; exporte uma cópia JSON antes de mudar esses dados.

![Aparição do monge](PREVIA-MONGE.png)

## Fontes e compilação

`src/` contém os módulos editáveis da interface, do áudio e da aventura. `fontes/` contém a cópia dos módulos usada na distribuição. `source/Launcher.cs` contém o lançador Windows. O motor da história e seus símbolos estão em `src/data/`.

Para reconstruir a interface, com Python 3:

```console
python tools/build.py
```

Para recompilar o lançador, a partir da raiz, no Windows:

```powershell
& "$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe" /nologo /target:winexe /optimize+ /platform:anycpu /reference:System.Windows.Forms.dll /out:TheBlackSanctum.exe source/Launcher.cs
```

`SOLUCAO.md` apresenta o passo a passo; `MAPA.md` descreve as conexões e `ROTEIRO.txt` contém os 230 comandos da validação. Os registros `VALIDACAO*.json` documentam a vitória, salvamentos, áudio e animações. A abertura visual do navegador pelo lançador não foi automatizada.

## Créditos e componentes

Aventura original: Bob Withers e Stephen O'Dea / Mark Data Products. Esta é uma adaptação independente, sem afiliação declarada aos autores originais. As licenças dos componentes de terceiros estão em `licencas/` e `src/vendor/`. Nenhuma licença ampla é atribuída aqui aos direitos da aventura original.

As ilustrações foram produzidas com image_gen; os prompts estão nos arquivos `ARTE-*.json`. As animações e a música são renderizadas em tempo real.
