import {Z80} from './vendor/z80/index.js';
// The proven adventure logic is preserved instruction-for-instruction.
// Only terminal/video/audio interfaces are replaced by the Windows presentation.
export class Story {
 constructor(rom,symbols){this.rom=rom;this.s=symbols;this.reset();}
 reset(){
  this.ram=new Uint8Array(65536);this.queue=[];this.bank=1;this.output='';this.restarts=0;
  const read=a=>a>=0x4000&&a<0x8000?this.rom[a-0x4000]:a>=0x8000&&a<0xC000?this.rom[this.bank*16384+a-0x8000]:this.ram[a];
  this.cpu=new Z80({tStateCount:0,readMemory:read,writeMemory:(a,v)=>{if(a>=0x6000&&a<0x6800)return;if(a>=0x7000&&a<0x7800){this.bank=v;return;}if(a>=0xC000)this.ram[a]=v;},contendMemory:()=>{},readPort:()=>255,writePort:()=>{},contendPort:()=>{}});
  this.cpu.regs.pc=this.rom[2]|this.rom[3]<<8;this.pump();return this.state();
 }
 ret(){this.cpu.regs.pc=this.cpu.popWord();}
 pump(){
  const s=this.s,c=this.cpu;
  for(let n=0;n<6000000;n++){
   const p=c.regs.pc;
   if(p===0x9C){if(!this.queue.length)return;c.regs.f&=~0x40;this.ret();}
   else if(p===0x9F){if(!this.queue.length)return;c.regs.a=this.queue.shift();this.ret();}
   else if(p===s.putc){let a=c.regs.a;if(a===13)this.output+='\n';else if(a!==10)this.output+=String.fromCharCode(a);this.ret();}
   else if(p===s.newline){this.output+='\n';this.ret();}
   else if(p===s.glyph||p===s.show_graphics||p===s.animate||p===s.music||p===s.draw_asset){this.ret();}
   else if(p===s.clear_text||p===s.more){this.ram[s.textrow]=14;this.ram[s.textcol]=0;this.ret();}
   else if(p===0x138){c.regs.a=0xD4;this.ret();}
   else if(p===0x24||p===0x5F||p===0x62||p===0x93||p===0x56||p===0x5C||p===0x4D){this.ret();}
   else {if(p<0x4000||p>=0x8000)throw Error('Falha no motor: '+p.toString(16));if(c.readByteInternal(p)===0x76){c.regs.pc++;c.regs.halted=0;}else c.step();}
  }
  throw Error('O motor excedeu o limite de execução.');
 }
 execute(text){
  this.output='';if(this.ram[this.s.won])return this.state();
  text=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().trim();
  if(text.length>32)throw Error('Use até 32 caracteres por comando.');
  this.queue.push(...new TextEncoder().encode(text+'\r'));this.pump();return this.state();
 }
 readString(ptr){let t='';for(let i=0;i<2048;i++){const a=this.cpu.readByteInternal(ptr++);if(!a)break;t+=String.fromCharCode(a);}return t;}
 state(){
  const r=this.ram,s=this.s;const items=[];for(let id=9;id<=38;id++){const p=(id===11?s.jug_names+r[s.jug]*2:s.item_names+id*2);const ptr=this.cpu.readByteInternal(p)|this.cpu.readByteInternal(p+1)<<8;items.push({id,location:r[s.loc+id],name:this.readString(ptr)});}
  // Tables contain the six historical directions; portals use explicit GO commands.
  const room=r[s.room];let p=s.exits+(room-1)*6;const exits=[];for(let i=0;i<6;i++){const dest=this.cpu.readByteInternal(p+i);if(dest)exits.push({command:['N','S','E','W','U','D'][i],label:['Norte','Sul','Leste','Oeste','Subir','Descer'][i],room:dest});}
  const flags={};for(const k of ['lit','fuel','paid','played','cabdoor','chapdoor','boards','coffin','voice','altar','snowwall','transformed','jug','haircut','won'])flags[k]=r[s[k]];
  return {room,flags,turns:r[s.turns]|r[s.turns+1]<<8,items,exits,text:this.output.trim()};
 }
 save(){return {format:'black-sanctum-windows',version:1,state:Array.from(this.ram.slice(0xC000,0xC200)),checkpoint:Array.from(this.ram.slice(0xC400,0xC600))};}
 load(data){if(data?.format!=='black-sanctum-windows'||data.version!==1||!Array.isArray(data.state)||data.state.length!==512||data.state.some(x=>!Number.isInteger(x)||x<0||x>255)||data.state[0]<1||data.state[0]>24)throw Error('Arquivo de partida inválido.');this.ram.set(data.state,0xC000);if(Array.isArray(data.checkpoint)&&data.checkpoint.length===512)this.ram.set(data.checkpoint,0xC400);this.queue=[];this.output='';this.cpu.regs.sp=0xF000;this.cpu.regs.pc=this.s.main;this.pump();return this.state();}
}
