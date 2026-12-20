/* v4.4 · evidence grades on older screens, Aether's Blob on Home, the billing case in Help,
   no shape above the onboarding record, and a tab for the first screen of Venture score */
window.V44={};

/* ---------- 1. one reliability scale (F_03K): primary, supported, interview, estimated, gap ---------- */
V44.MEANS={
 'Third-party document, public register, or reference-checked':'A primary document checkable by a third party: a filing, a bank record, a signed contract',
 'Internal document, structured analysis, or derived from a source':'Two or more independent secondary sources agreeing',
 'Founder-stated, plausible, not corroborated':'Stated by a named participant',
 'Nothing exists. Scored as absent rather than assumed.':'No data. Recorded, never estimated silently.'};
V44.PHR=[
 ['Evidenced, Supported, Claimed, Absent.','Primary, Supported, Interview, Estimated, Gap: one reliability scale.'],
 ['is marked Absent','is marked Gap'],
 ['Claimed \u2192 Evidenced','Interview \u2192 Primary'],
 ['Evidenced \u2192 Evidenced, proven','Primary \u2192 Primary, proven'],
 ['Absent \u2192 Supported','Gap \u2192 Supported'],
 ['Evidenced evidence','Primary evidence'],
 ['Evidenced + ','Primary + ']];
V44.career=el=>{const r=el.closest('tr,.row,.dl > div,li,.tm,.team > *');const t=(r||el.parentElement||el).textContent||'';return /\bCV\b|Founder \u00b7|Partner \u00b7|Principal \u00b7|Analyst|career/.test(t);};
V44.gradeNode=function(n){let t=n.nodeValue;if(!t||!/Evidenced|Claimed|Absent|absent rather|Third-party document|Internal document|Founder-stated/.test(t))return;const el=n.parentElement;if(!el||el.closest('script,style,textarea'))return;
 const o=t,k=t.trim();
 if(V44.MEANS[k])t=t.replace(k,V44.MEANS[k]);
 else if(k==='Evidenced'){if(!V44.career(el))t=t.replace('Evidenced','Primary');}
 else if(k==='Claimed')t=t.replace('Claimed','Interview');
 else if(k==='Absent')t=t.replace('Absent','Gap');
 else{for(const [a,b] of V44.PHR)if(t.indexOf(a)>-1)t=t.split(a).join(b);
  /* a grade with its reason: "Evidenced, 10 of 11 interviewees…" */
  t=t.replace(/\bEvidenced(,| against| from)\s+([^]*)/,(m,sep,rest)=>{if(/\bCV\b/.test(rest))return m;const g=/interview/i.test(rest)?'Interview':/landscape|published/i.test(rest)?'Supported':'Primary';
   return g+' \u00b7 '+(sep===' against'?'checked against ':sep===' from'?'from ':'')+rest;});
  t=t.replace(/\u00b7 Evidenced\b/g,'\u00b7 Primary');}
 if(t!==o)n.nodeValue=t;};
V44.grade=function(root){if(!root)return;const doc=root.ownerDocument||root;try{const w=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))V44.gradeNode(n);}catch(e){}};
V44.gradeAll=function(){V44.grade(document.body);document.querySelectorAll('iframe').forEach(f=>{try{const d=f.contentDocument;if(d&&d.body){V44.grade(d.body);if(!d._v44){d._v44=1;new MutationObserver(()=>{clearTimeout(d._v44t);d._v44t=setTimeout(()=>V44.grade(d.body),40);}).observe(d.body,{childList:true,subtree:true,characterData:true});}}}catch(e){}});};

/* ---------- 2. Venture score and Performance: the first screen gets its own tab ---------- */
(function(){const os=openStage;openStage=function(id){const r=os.apply(this,arguments);try{const el=STACK[STACK.length-1];const vt=(typeof VF_TABS!=='undefined'&&VF_TABS[id])||null;if(!el||!vt||!vt.tabs.length)return r;
 const tabs=el.querySelector('.tabs'),tb=el.querySelector('#tabb'),wrap=el.querySelector('.vf-wrap'),fr=el.querySelector('iframe.vf');if(!tabs||!tb||!wrap||!fr)return r;
 if(wrap.hidden||tabs.querySelector('button.on'))return r;           /* only where the page opens on a screen with no tab */
 const first=vt.tabs[0],lab=first[2].charAt(0)+first[2].slice(1).toLowerCase();
 const sum=tabs.querySelector('button[data-t="sum"]');
 const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.t=first[0];b.className='on';b.innerHTML=lab;
 if(sum)sum.insertAdjacentElement('afterend',b);else tabs.prepend(b);
 b.onclick=()=>{tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));tb.hidden=true;wrap.hidden=false;
  try{fr.contentWindow.postMessage({vf:1,stage:id,pane:first[0]},'*');}catch(e){}const ob=el.querySelector('.ov-b');if(ob)ob.scrollTo({top:0,behavior:'smooth'});};
 }catch(e){console.warn('v44 stage',e);}return r;};})();

/* ---------- 3. onboarding to staffing: no shape above the record, names as in the record ---------- */
V44.inputs=function(){document.querySelectorAll('.ov.entry input[type="text"],.ov.entry input:not([type])').forEach(i=>{if(i._v44||!i.value)return;i._v44=1;try{const v=V4.fix(i.value);if(v!==i.value){i.value=v;i.defaultValue=v;}}catch(e){}});};

/* ---------- 4. the billing case in Help, read from the record (workspace.help) ---------- */
V44.helpCase=function(){const H=((V42.SEED||{}).workspace||{}).help;if(!H)return '';const at=H.at||0;
 return '<div class="v44-case" role="group" aria-label="Your case"><div class="v44-ch"><span class="lbl">Your case</span><b>'+H.case+'</b><span class="pill up"><span class="d"></span>'+H.status+'</span></div>'+
  '<ol class="v44-st">'+H.states.map((s,i)=>'<li class="'+(i<at?'done':i===at?'now':'')+'"><i></i><span>'+s+'</span></li>').join('')+'</ol>'+
  '<p class="v44-cn">'+H.team_contact+'. The case closes only when you confirm it is resolved.</p>'+
  '<div class="v44-row"><button class="mini" data-v44="ok">Confirm it is resolved</button><button class="mini ghost" data-v44="person">Ask for a person</button></div></div>';};
(function(){const oh=openHelp;openHelp=function(){const r=oh.apply(this,arguments);setTimeout(()=>{try{const el=STACK[STACK.length-1];const col=el&&(el.querySelector('.chat-col')||el.querySelector('.ov-b'));if(!col||col.querySelector('.v44-case'))return;
 col.insertAdjacentHTML('afterbegin',V44.helpCase());const c=col.querySelector('.v44-case');if(!c)return;
 c.querySelector('[data-v44="ok"]').onclick=function(){const li=c.querySelectorAll('.v44-st li');li.forEach(x=>{x.className='done';});c.querySelector('.v44-ch .pill').innerHTML='<span class="d"></span>Closed: you confirmed it';this.disabled=true;try{V3.hmiEv&&V3.hmiEv('confirmed');}catch(e){}};
 c.querySelector('[data-v44="person"]').onclick=function(){this.disabled=true;c.querySelector('.v44-cn').textContent='Asked for a person. '+((V42.SEED.workspace.help||{}).team_contact||'')+'.';};
 }catch(e){console.warn('v44 help',e);}},60);return r;};})();

/* ---------- 5. Aether's Blob on Home: beside the twin, never inside ---------- */
V44.BLOB='<svg class="v44-blob" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="v44bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4FFA6"/><stop offset="1" stop-color="#C6FF34"/></linearGradient></defs>'+
 '<path d="M37 5c11 2 22 10 22 23 0 14-9 29-25 30C18 59 5 49 5 33 5 17 22 2 37 5z" fill="#A8E01F" opacity=".55" transform="translate(3 2)"/>'+
 '<path d="M33 4c13 1 25 11 25 25 0 15-11 29-27 29C16 58 5 46 6 31 7 16 19 3 33 4z" fill="url(#v44bg)"/></svg>';
V44.blob=function(){const h=document.getElementById('hbrief');if(!h)return;h.querySelectorAll('.br-ae').forEach(a=>{if(a.querySelector('.v44-blob'))return;a.classList.add('v44-held');a.insertAdjacentHTML('afterbegin',V44.BLOB);});};

/* ---------- styles ---------- */
(function(){const css=`
/* the progress header: words and figures only, no cube shape */
.vform2 .vf-svg,.vform2 .vf-cv2{display:none!important}
.vform2 .vf2-n{left:0!important;transform:none!important}
.br-ae.v44-held{position:relative;width:52px;height:52px;flex:0 0 52px;border:0!important;border-radius:0!important;background:none!important;overflow:visible!important}
.br-ae.v44-held .v44-blob{position:absolute;inset:0;width:100%;height:100%}
.br-ae.v44-held img{position:relative;width:42px!important;height:42px!important;margin-top:2px;filter:drop-shadow(0 2px 3px rgba(10,11,10,.45))}
.v44-case{border:1px solid var(--edge2);border-radius:16px;padding:14px 16px;background:rgba(14,17,13,.7)}
.v44-ch{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.v44-ch .lbl{color:var(--acid)}.v44-ch b{font:500 16px var(--f-disp)}
.v44-st{list-style:none;margin:14px 0 10px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.v44-st li{position:relative;padding-top:16px;font-size:12.5px;color:var(--graph);min-width:0}
.v44-st li i{position:absolute;top:0;left:0;right:0;height:4px;border-radius:3px;background:var(--c600)}
.v44-st li.done i,.v44-st li.now i{background:var(--up)}.v44-st li.done,.v44-st li.now{color:var(--bone)}
.v44-st li.now span::after{content:' \u00b7 now';color:var(--up);font-family:var(--f-mono);font-size:11px}
.v44-cn{margin:0 0 10px;font-size:13px;color:var(--dim)}
.v44-case .v44-row{display:flex;gap:8px;flex-wrap:wrap}
@media (max-width:640px){.v44-st{grid-template-columns:1fr}.v44-st li{padding:0 0 0 14px}.v44-st li i{top:3px;bottom:3px;right:auto;width:4px;height:auto}}
`;const s=document.createElement('style');s.id='v44css';s.textContent=css;document.head.appendChild(s);})();

/* ---------- run the passes as screens appear ---------- */
V44.pass=function(){try{V44.gradeAll();V44.inputs();V44.blob();}catch(e){console.warn('v44 pass',e);}};
new MutationObserver(()=>{clearTimeout(V44._t);V44._t=setTimeout(V44.pass,80);}).observe(document.body,{childList:true,subtree:true});
setTimeout(V44.pass,400);setInterval(()=>{try{V44.gradeAll();}catch(e){}},1500);
