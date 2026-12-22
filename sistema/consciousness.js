// V0.14.0-alpha.3 — private connection diagnostics, no persistent credentials.
window.mountConsciousness = function(root) {
 if (!['P3','C0P4S'].includes(sessionRole)) return;
 const section=document.createElement('section'); section.className='lcd-group';
 section.innerHTML='<h3>CONSCIOUSNESS // TESTE PRIVADO</h3><p>Google Gemini — chave temporária. Não utilize em sessões públicas.</p><input type="password" autocomplete="off" spellcheck="false" placeholder="Chave de API" aria-label="Chave de API" style="width:100%;box-sizing:border-box;background:#160b10;color:#e5b16b;border:1px solid #85434b;padding:6px"><div class="lcd-actions"><button data-list>CONSULTAR MODELOS</button></div><label>Modelo <select aria-label="Modelo" style="width:100%;background:#160b10;color:#e5b16b"><option value="auto">Automático (Flash / Flash-Lite)</option></select></label><div class="lcd-actions"><button data-test>TESTAR CONEXÃO</button><button data-clear>LIMPAR CHAVE</button></div><p role="status" style="white-space:pre-wrap;overflow-wrap:anywhere">○ INATIVO</p>';
 root.append(section);
 const input=section.querySelector('input'), select=section.querySelector('select'), status=section.querySelector('[role=status]'), list=section.querySelector('[data-list]'), test=section.querySelector('[data-test]'), clear=section.querySelector('[data-clear]');
 let key='', models=[];
 const base='https://generativelanguage.googleapis.com/v1beta/';
 async function request(path,body){
  const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),60000);
  try {
   const r=await fetch(base+path,{method:body?'POST':'GET',headers:{'x-goog-api-key':key,...(body?{'Content-Type':'application/json'}:{})},signal:controller.signal,...(body?{body:JSON.stringify(body)}:{})});
   const data=await r.json().catch(()=>({}));
   if(!r.ok){const e=new Error('HTTP '+r.status+' — '+String(data.error?.message||r.statusText).split(key).join('[oculto]').slice(0,400));e.code=r.status;throw e;}
   return data;
  }finally{clearTimeout(timer);}
 }
 async function discover(){
  const found=[]; let token='';
  do{const data=await request('models?pageSize=100'+(token?'&pageToken='+encodeURIComponent(token):''));found.push(...(data.models||[]));token=data.nextPageToken||'';}while(token);
  models=found.filter(m=>m.supportedGenerationMethods?.includes('generateContent')&&/^models\/gemini-[\d.]+-flash(?:-lite)?$/.test(m.name)).sort((a,b)=>Number(!a.name.endsWith('-lite'))-Number(!b.name.endsWith('-lite'))||b.name.localeCompare(a.name,undefined,{numeric:true}));
  const previous=select.value;select.replaceChildren(new Option('Automático (Flash / Flash-Lite)','auto'));
  models.forEach(m=>select.add(new Option(m.name.replace('models/',''),m.name)));if(models.some(m=>m.name===previous))select.value=previous;
  if(!models.length)throw new Error('Nenhum modelo Flash estável disponível para generateContent.');
 }
 function busy(value){list.disabled=test.disabled=clear.disabled=input.disabled=select.disabled=value;}
 function errorText(e){return e.name==='AbortError'?'Tempo limite excedido (60 s).':e.message;}
 async function run(onlyList){
  const entered=input.value.trim();input.value='';if(entered&&entered!==key){key=entered;models=[];select.value='auto';}if(!key){status.textContent='Insira a chave primeiro.';return;}
  busy(true);try{
   if(onlyList||!models.length){status.textContent='Consultando modelos…';await discover();}
   if(onlyList){status.textContent='● '+models.length+' modelo(s) compatível(is). A disponibilidade gratuita depende da sua cota.';return;}
   const candidates=select.value==='auto'?models.slice(0,4):models.filter(m=>m.name===select.value);const errors=[];
   for(const model of candidates){
    status.textContent='Testando '+model.name+'…'+(errors.length?'\n'+errors.join('\n'):'');
    try{
     const result=await request(model.name+':generateContent',{contents:[{parts:[{text:'Responda apenas com: CONEXÃO ESTABELECIDA.'}]}],generationConfig:{maxOutputTokens:512}});
     const answer=result.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();
     if(!answer)throw new Error('Resposta vazia: '+(result.candidates?.[0]?.finishReason||'sem conteúdo'));
     status.textContent='● CONEXÃO ESTABELECIDA\n'+model.name+'\n'+answer+(errors.length?'\nTentativas anteriores:\n'+errors.join('\n'):'');return;
    }catch(e){errors.push(model.name+': '+errorText(e));if(select.value!=='auto'||[400,401,403].includes(e.code))break;if(e.code===429)break;if(![404,500,502,503,504].includes(e.code)&&e.name!=='AbortError')break;}
   }
   status.textContent='○ FALHA\n'+errors.join('\n')+'\nConfira disponibilidade e cotas no AI Studio.';
  }catch(e){status.textContent='○ FALHA: '+errorText(e);}finally{busy(false);}
 }
 list.onclick=()=>run(true);test.onclick=()=>run(false);clear.onclick=()=>{key='';input.value='';models=[];select.replaceChildren(new Option('Automático (Flash / Flash-Lite)','auto'));status.textContent='○ CHAVE REMOVIDA';};
};
