# The Black Sanctum — Windows com lançador EXE

Extraia **todo o ZIP** e abra **TheBlackSanctum.exe**. Mantenha o executável, JOGAR.html, game.js, style.css e assets na mesma pasta. Não abra diretamente de dentro do ZIP.

O executável abre o jogo no navegador padrão instalado no Windows 11 e encerra imediatamente. O jogo permanece no navegador; não precisa de servidor nem de conexão com a internet. Esta edição preserva os interiores fechados, música e lógica da edição HTML validada. Nuvens em movimento, pinheiros ao vento, chamas oscilantes e espelho cintilante animam os ambientes. Um monge de rosto oculto aparece junto dos avisos reais de vulto ou monge da história; veja ANIMACOES.md. F2 permite observar os cenários sem os painéis.

O lançador é compilado em C#/.NET Framework 4.x, sem compactador, ofuscação, downloads, instalação ou extração automática. Não contém certificado de assinatura digital. Isso não garante aprovação do Norton; não foi realizada uma validação pelo Norton. Se houver bloqueio, guarde o nome exato da detecção para análise.

Os salvamentos continuam no armazenamento local do navegador. Antes de mudar de pasta ou navegador, use a exportação JSON e importe a cópia na nova localização. Abra JOGAR.html diretamente se preferir.

As instruções completas de comandos e da edição gráfica estão em MANUAL-OFFLINE.md; ignore nesse manual a indicação de ausência de EXE, pois ela descreve a base HTML. SOLUCAO.md contém o passo a passo.

source/Launcher.cs contém o fonte integral do lançador. Para recompilar a partir da pasta do jogo, use:

    C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /optimize+ /platform:anycpu /reference:System.Windows.Forms.dll /out:TheBlackSanctum.exe source\Launcher.cs

VALIDACAO-EXE.json registra compilação e verificação de arquivos do lançador. VALIDACAO.json registra os testes da edição HTML idêntica: roteiro de 230 comandos até a vitória, 24 ambientes visitados, salvamentos e áudio. A abertura visual pelo navegador padrão não foi automatizada nesta compilação.
