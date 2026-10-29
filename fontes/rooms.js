export const rooms=[null,
['A cabana na neve','Montanhas · Exterior','A floresta se cala sob a neve. Ao longe, a luz de uma cabana é o único sinal de vida entre os pinheiros.','snow'],
['Entre os pinheiros','Montanhas · Floresta','Os troncos se repetem como colunas. O vento apaga pegadas antes que você consiga reconhecê-las.','snow'],
['O desfiladeiro gelado','Montanhas · Trilha','O caminho se divide sob galhos pesados. Há uma clareira além da névoa, mas a montanha confunde as direções.','snow'],
['A soleira','Cabana · Entrada','A madeira estala no frio. Uma parede de neve se acumula diante da porta da cabana.','snow'],
['Fogo entre as sombras','Cabana · Sala de estar','A lareira mantém o inverno do lado de fora. A escada sobe para o silêncio do andar superior.','fire'],
['O sono sem sonhos','Cabana · Quarto','Uma mulher permanece em um transe profundo. A chama de uma vela mal alcança o armário do outro lado do quarto.','candle'],
['O outro lado do vidro','Cabana · Armário','O cheiro de madeira antiga dá lugar ao frio de pedra. O reflexo no espelho parece ter profundidade demais.','mirror'],
['Além do espelho','Mosteiro · Ala norte','O ar é úmido e imóvel. Atrás de você, o espelho é uma lembrança improvável da cabana.','torch'],
['A encruzilhada de bronze','Mosteiro · Corredor central','As tochas revelam uma placa de bronze. A porta de madeira guarda o acesso à antiga capela.','torch'],
['O órgão das vigílias','Mosteiro · Capela','Tubos de metal se erguem entre estátuas silenciosas. A sala parece esperar uma única sequência de notas.','chapel'],
['O círculo de sal','Santuário · Câmara ritual','O corvo observa o círculo. Cada ruído parece vir de muito longe, embora as paredes estejam próximas.','ritual'],
['A passagem sob a pedra','Subsolo · Passagem em arco','Degraus desaparecem na escuridão. Um duto estreito corta a parede, baixo demais para ser uma passagem comum.','crypt'],
['A cripta','Subsolo · Câmara funerária','O caixão ocupa o centro da cripta. A luz encontra umidade nas pedras e nada explica o frio que vem de dentro.','crypt'],
['A galeria dos ecos','Mosteiro · Corredor oeste','Arcos sucessivos devolvem os seus passos. Há corredores onde a luz parece terminar antes da parede.','torch'],
['A cela vazia','Mosteiro · Pequena sala','O banco de madeira está vazio. Uma tocha mal ilumina as portas e as paredes de pedra.','candle'],
['O corredor interditado','Mosteiro · Passagem das tábuas','Madeira antiga e pedra partida escondem outras rotas. O ar que passa pelas frestas é mais frio.','torch'],
['A escada do guardião','Mosteiro · Fim do corredor','Uma escada íngreme sobe entre vigas escuras. Poeira cai lentamente do sótão.','candle'],
['O último guardião','Mosteiro · Sótão','Entre caixas e ferramentas, o velho aguarda. A expressão dele não revela há quanto tempo está aqui.','candle'],
['A ala esquecida','Mosteiro · Corredor leste','Velas ocupam nichos na pedra. Uma porta leva ao estúdio; o corredor continua além da sombra do pilar.','torch'],
['Os livros que restaram','Mosteiro · Estúdio','Pergaminhos e volumes de couro guardam o que o mosteiro tentou esquecer. A poeira não cobriu tudo.','study'],
['O cruzamento das vigílias','Mosteiro · Corredor de ligação','As passagens se encontram sob arcos altos. A corrente de ar faz as chamas se inclinarem na mesma direção.','torch'],
['Onde a luz termina','Mosteiro · Fim do corredor','Uma pequena entrada se abre ao lado da última tocha. O silêncio adiante parece mais pesado.','torch'],
['A alcova da lanterna','Mosteiro · Alcova','O metal de uma velha lanterna ainda reflete a luz. Tábuas e uma porta estreita escondem uma passagem.','candle'],
['O lugar entre os lugares','Aprisionamento · Desconhecido','As estátuas cercam uma distância impossível. O corpo não responde. Talvez as palavras certas ainda possam atravessar este lugar.','prison']
].map((r,id)=>r?{id,title:r[0],area:r[1],description:r[2],mood:r[3]}:null);
export const itemLabels={9:'Neve',10:'Agulhas de pinheiro',11:'Garrafa de vinho',15:'Rede de borboletas',16:'Fósforos',17:'Mulher',18:'Manto',19:'Manuscrito',20:'Partitura',21:'Lanterna',23:'Chaves',24:'Tesoura',25:'Serrote',26:'Corvo',27:'Martelo',28:'Tábuas',29:'Pregos',30:'Mecha de cabelo',31:'Lençol',32:'Sal',33:'Pá',34:'Pena',35:'Bilhete',38:'Cinzas'};
export function progress(state){let f=state.flags;return Math.min(1, .06+(state.room>=8?.14:0)+(f.paid?.1:0)+(f.played?.12:0)+(f.coffin?.08:0)+(f.haircut?.08:0)+(f.altar?.08:0)+(f.transformed?.07:0)+f.voice*.08+(f.won===1?.3:0));}
export function interactions(s){const r=s.room,f=s.flags,a=[];const add=(label,command)=>a.push({label,command});
 if(r===1)add('Aproximar da cabana','GO CABIN');if(r===4){add(f.cabdoor?'Entrar':'Abrir a porta',f.cabdoor?'GO DOOR':'OPEN DOOR');}
 if(r===5){add('Subir a escada','GO STAIRS');add('Examinar a lareira','LOOK FIREPLACE');add(f.cabdoor?'Fechar a porta':'Abrir a porta',f.cabdoor?'CLOSE DOOR':'OPEN DOOR');if(f.cabdoor)add('Sair da cabana','GO DOOR');}
 if(r===6){add('Examinar a mulher','LOOK WOMAN');add('Abrir o armário','GO CLOSET');}if(r===7||r===8)add('Atravessar o espelho','GO MIRROR');
 if(r===9){add('Ler a placa','LOOK SIGN');add('Examinar a porta','LOOK DOOR');if(f.chapdoor)add('Entrar na capela','GO DOOR');}
 if(r===10){add('Examinar o órgão','LOOK ORGAN');if(f.played)add('Passagem secreta','GO PASSAGE');}if(r===11){add('Examinar o atril','LOOK LECTERN');add('Examinar o círculo','LOOK CIRCLE');add('Entrar no duto','GO VENT');}
 if(r===12)add('Atravessar o duto','GO VENT');if(r===13)add('Examinar o caixão','LOOK COFFIN');if(r===17)add('Subir ao sótão','GO STAIRS');
 if(r===18)add('Examinar o velho','LOOK MAN');if(r===20)add('Examinar as estantes','LOOK BOOKS');if(r===23)add('Examinar as tábuas','LOOK BOARDS');return a;
}
