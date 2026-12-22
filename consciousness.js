// V0.14.0-alpha.1 — private connection test; no persistent credentials.
window.mountConsciousness = function(root) {
 if (!['P3','C0P4S'].includes(sessionRole)) return;
 const section=document.createElement('section'); section.className='lcd-group';
 section.innerHTML='<h3>CONSCIOUSNESS // TESTE PRIVADO</h3><p>Google Gemini — chave temporária. Não utilize em sessões públicas.</p><input type="password" autocomplete="off" spellcheck="false" placeholder="Chave de API" aria-label="Chave de API" style="width:100%;box-sizing:border-box"><div class="lcd-actions"><button>TESTAR CONEXÃO</button></div><p role="status" style="white-space:pre-wrap;overflow-wrap:anywhere">○ INATIVO</p>';
 root.append(section);
 const input=section.querySelector('input'), button=section.querySelector('button'), status=section.querySelector('[role=status]');
 button.onclick=async()=>{
  const key=input.value.trim(); input.value=''; if(!key){status.textContent='Insira a chave primeiro.';return;}
  button.disabled=true; status.textContent='Consultando modelos…';
  const base='https://generativelanguage.googleapis.com/v1beta/';
  const headers={'x-goog-api-key':key,'Content-Type':'application/json'};
  const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),30000);
  async function request(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',headers,signal:controller.signal,...(body?{body:JSON.stringify(body)}:{})}); if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}
  try{
   const data=await request('models?pageSize=100');
   const candidates=(data.models||[]).filter(m=>m.supportedGenerationMethods?.includes('generateContent')&&/^models\/gemini-[\d.]+-flash(?:-lite)?$/.test(m.name));
   const model=candidates.sort((a,b)=>b.name.localeCompare(a.name,undefined,{numeric:true}))[0];
   if(!model)throw new Error('Nenhum modelo Flash estável encontrado.');
   status.textContent='Testando '+model.name+'…';
   const result=await request(model.name+':generateContent',{contents:[{parts:[{text:'Responda apenas com: CONEXÃO ESTABELECIDA.'}]}],generationConfig:{maxOutputTokens:128}});
   const answer=result.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();
   if(!answer)throw new Error('Modelo retornou resposta vazia.');
   status.textContent='● CONEXÃO ESTABELECIDA\n'+model.name+'\n'+answer;
  }catch(e){status.textContent='○ FALHA: '+(e.name==='AbortError'?'Tempo limite excedido.':e.message)+'\nConfira a chave, disponibilidade e limites no AI Studio.';}
  finally{clearTimeout(timer);button.disabled=false;}
 };
};
