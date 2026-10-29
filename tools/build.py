from pathlib import Path
import re,json,shutil
out=Path(__file__).resolve().parent.parent;base=out/'src';cache={};order=[]
# Conversao estatica de modulos locais para closures, sem minificacao nem eval.
def module(path):
 path=path.resolve();key=path.relative_to(base).as_posix()
 if key in cache:return key
 cache[key]=None;s=path.read_text(encoding='utf-8-sig');exports=[];imports=[]
 def imp(m):
  bindings,rel=m.groups();dep=module(path.parent/rel);imports.append('const {'+bindings.replace(' as ',':')+'}=modules['+json.dumps(dep)+'];');return ''
 s=re.sub(r'import\s*\{([^}]+)\}\s*from\s*[\'"]([^\'"]+)[\'"];?',imp,s)
 def star(m):
  dep=module(path.parent/m[1]);imports.append('Object.assign(result,modules['+json.dumps(dep)+']);');return ''
 s=re.sub(r'export\s*\*\s*from\s*[\'"]([^\'"]+)[\'"];?',star,s)
 def exp(m):exports.append(m[2]);return m[1]+' '+m[2]
 s=re.sub(r'export\s+(class|function|const|let|var)\s+(\w+)',exp,s)
 s=re.sub(r'^//# sourceMappingURL=.*$','',s,flags=re.M)
 if key=='app.js':s=offline_app(s)
 code='\n// Module: '+key+'\nmodules['+json.dumps(key)+']=(()=>{\nconst result={};\n'+'\n'.join(imports)+'\n'+s+'\nObject.assign(result,{'+','.join(exports)+'});return result;\n})();\n'
 cache[key]=code;order.append(key);return key

def offline_app(s):
 a=s.index('const apiPath=');b=s.index('function toast(',a)
 storage=r'''// Only browser-owned storage: no server, shell, native calls or network requests.
const storagePrefix='black-sanctum-offline-v1:';
let storageWarningShown=false;
async function api(name,data){
 if(!['save','auto','prefs'].includes(name))return {ok:true};
 try{if(data===undefined){const text=localStorage.getItem(storagePrefix+name);return text?JSON.parse(text):null;}
 localStorage.setItem(storagePrefix+name,JSON.stringify(data));return {ok:true};}
 catch(e){if(data!==undefined&&!storageWarningShown){storageWarningShown=true;toast('O navegador bloqueou o salvamento local. Use Exportar cópia da partida.');}if(data===undefined)return null;throw Error('Não foi possível gravar no navegador. Exporte uma cópia JSON.');}
}
function downloadSave(data){const url='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(data,null,2));const a=document.createElement('a');a.href=url;a.download='BLACK-SANCTUM-PARTIDA-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';a.hidden=true;document.body.append(a);a.click();setTimeout(()=>{a.remove();},10000);}
function showBackup(data=snapshot()){$('backupText').value=JSON.stringify(data,null,2);if(!$('backupDialog').open)$('backupDialog').showModal();}
async function importSave(file){try{if(!file)return;if(file.size>262144)throw Error('Arquivo de partida grande demais.');const data=JSON.parse(await file.text());const payload=data.game?data:{game:data};const next=story.load(payload.game);render(next);await api('save',payload).catch(()=>{});await start();auto();toast('Partida importada.');}catch(e){toast('Não foi possível importar: '+e.message);}finally{$('importFile').value='';}}
'''
 s=s[:a]+storage+s[b:]
 s=s.replace("new URL('../assets/scenes/room-'", "new URL('./assets/scenes/room-'")
 a=s.index('async function save(){');b=s.index('async function load(',a)
 s=s[:a]+'''async function save(){const data=snapshot();try{await api('save',data);toast('Partida salva neste navegador.');}catch{showBackup(data);toast('Guarde uma cópia JSON antes de fechar.');}}\n'''+s[b:]
 s=s.replace("toast('Nenhuma partida salva neste espaço.');", "toast('Não há partida neste navegador. Use Importar partida para abrir um arquivo JSON.');")
 s=re.sub(r"setInterval\(\(\)=>api\('ping'\)\.catch\(\(\)=>\{\}\),5000\);",'',s)
 s=s.replace("fetch('data/symbols.json').then(r=>r.json())",'Promise.resolve(embeddedSymbols)').replace("fetch('data/lights.json').then(r=>r.json())",'Promise.resolve(embeddedLights)')
 s=s.replace("$('welcome').showModal();", "$('backupSave').onclick=()=>{$('settingsDialog').close();showBackup();};$('closeBackup').onclick=()=>$('backupDialog').close();$('downloadBackup').onclick=()=>downloadSave(JSON.parse($('backupText').value));$('copyBackup').onclick=async()=>{try{await navigator.clipboard.writeText($('backupText').value);toast('Cópia da partida copiada.');}catch{$('backupText').focus();$('backupText').select();toast('Pressione Ctrl+C para copiar a partida.');}};$('importFile').onchange=e=>importSave(e.target.files[0]);$('importSave').onclick=()=>{$('settingsDialog').close();$('importFile').click();};\n $('welcome').showModal();")
 s=s.replace("'Pronto · imagens e áudio disponíveis offline'", "'Pronto · edição offline sem executável'")
 return s

module(base/'app.js')
embedded='const embeddedSymbols='+json.dumps(json.loads((base/'data/symbols.json').read_text()))+';\nconst embeddedLights='+json.dumps(json.loads((base/'data/lights.json').read_text()))+';\n'
bundle='"use strict";\n// The Black Sanctum: readable offline distribution, all dependencies included.\n(()=>{\nconst modules=Object.create(null);\n'+embedded+''.join(cache[k] for k in order)+'\n})();\n'
(out/'game.js').write_text(bundle,encoding='utf-8')
html=(base/'index.html').read_text(encoding='utf-8')
html=html.replace('<script type="module" src="app.js"></script>','<script src="game.js" defer></script>')
html=html.replace('<button id="restart">Nova partida</button>','<button id="backupSave">Exportar cópia da partida</button><button id="importSave">Importar partida (.json)</button><button id="restart">Nova partida</button>')
html=html.replace('<script src="game.js" defer></script>','<dialog id="backupDialog"><h2>Cópia da partida</h2><p>Guarde o JSON para importar depois. Você também pode copiar o texto e salvá-lo em um arquivo .json.</p><textarea id="backupText" readonly aria-label="Dados JSON da partida" style="width:100%;height:150px;background:#0b1319;color:#e8dfc5;font:12px monospace;padding:10px"></textarea><button id="downloadBackup">Baixar arquivo JSON</button><button id="copyBackup">Copiar texto</button><button id="closeBackup" class="primary">Voltar</button></dialog><input id="importFile" type="file" accept=".json,application/json" hidden>\n<script src="game.js" defer></script>')
# Restricao explicita: a apresentacao local nao precisa de conexoes externas.
html=html.replace('<meta name="viewport"', '<meta http-equiv="Content-Security-Policy" content="default-src \'self\' file: data: blob:; script-src \'self\' file:; style-src \'self\' file: \'unsafe-inline\'; img-src \'self\' file: data: blob:; connect-src \'none\'; object-src \'none\'">\n<meta name="viewport"')
(out/'JOGAR.html').write_text(html,encoding='utf-8')
# Fonte identico ao bundle, com divisao por modulos para facilitar revisao.
for key in order:
 target=out/'fontes'/key;target.parent.mkdir(parents=True,exist_ok=True)
 text=(base/key).read_text(encoding='utf-8-sig')
 if key=='app.js':
  text=offline_app(text);text='// embeddedSymbols e embeddedLights sao definidos no game.js.\n'+text
 target.write_text(text,encoding='utf-8')
print('Offline bundle:',len(bundle),'caracteres;',len(order),'modulos; 27 imagens locais.')


for name in ['style.css','favicon.svg']:
 shutil.copy2(base/name,out/name)
