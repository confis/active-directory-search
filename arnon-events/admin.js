(function(){
  "use strict";
  var SB_URL='https://bsqwseurljepckllgbhw.supabase.co';
  var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzcXdzZXVybGplcGNrbGxnYmh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNzIyNTMsImV4cCI6MjExMTY0ODI1M30.XeF3kGKdiYuaIDyMV1a-0TddHIp0vAzVzyHzm_CXQxw';
  var sb=window.supabase.createClient(SB_URL,SB_KEY);
  var BUCKET='event-media';
  var $=function(id){return document.getElementById(id);};

  /* Hebrew labels for stored keys */
  var L={
    ev_conf:"כנס",ev_lecture:"הרצאה",ev_launch:"השקת מוצר",ev_panel:"פאנל / שיח",ev_training:"הכשרה / סדנה",ev_ceremony:"טקס",ev_board:"ישיבת הנהלה",ev_customer:"אירוע לקוחות",ev_other:"אחר",
    seat_theater:"תיאטרון (שורות)",seat_classroom:"כיתה (שולחנות)",seat_u:"פרסה / U",seat_stand:"עמידה / קוקטייל",seat_other:"אחר",
    mic_hand:"מיקרופון יד",mic_lav:"מיקרופון דש / מדונה",mic_pod:"פודיום",mic_none:"ללא",
    att_person:"נוכח פיזית",att_remote:"מרחוק (זום)",
    pod_req:"נדרש",pod_no:"לא נדרש",
    zh_crew:"הצוות שלנו (ארנון)",zh_client:"הלקוח",
    mw_arrival:"כניסה / התכנסות",mw_breaks:"הפסקות",mw_exit:"יציאה",
    zr_share:"שיתוף המצגת לזום",zr_show:"הצגת משתתפי הזום באולם",zr_record:"הקלטת המפגש",
    ct_welcome:"שקופית פתיחה / ברוכים הבאים",ct_logo:"לוגו",ct_deck:"מצגת",ct_video:"וידאו / לופ",ct_bg:"תמונת רקע",ct_none:"ללא תוכן",
    scr_hall1:"אולם · מסך 1",scr_hall2:"אולם · מסך 2",scr_hall3:"אולם · מסך 3",scr_hall4:"אולם · מסך 4",scr_lobbyTv:"לובי · טלוויזיה",scr_lobbyPortrait:"לובי · מסך אנכי",
    hall1:"אולם · מסך 1",hall2:"אולם · מסך 2",hall3:"אולם · מסך 3",hall4:"אולם · מסך 4",lobbyTv:"לובי · טלוויזיה",lobbyPortrait:"לובי · מסך אנכי (823×1080)"
  };
  function lab(k){return (k&&L[k])?L[k]:(k||'');}
  var FILE_KIND={logo:"לוגו / שקופית פתיחה",main_deck:"מצגת ראשית",loop:"וידאו / לופ רקע",portrait:"מסך אנכי (823×1080)",screen:"מסך",deck:"מצגת דובר",music:"מוזיקת רקע"};
  var STATUS={new:"חדש",confirmed:"אושר",in_progress:"בביצוע",done:"הסתיים",cancelled:"בוטל"};
  var STATUS_ORDER=["new","confirmed","in_progress","done","cancelled"];

  /* Logo */
  (function(){var s=$('sunburst');if(!s)return;var ns='http://www.w3.org/2000/svg',n=24,i;for(i=0;i<n;i++){var a=(i/n)*Math.PI*2,ev=(i%2===0),inr=ev?9:15,out=ev?47:39,ln=document.createElementNS(ns,'line');ln.setAttribute('x1',(Math.cos(a)*inr).toFixed(1));ln.setAttribute('y1',(Math.sin(a)*inr).toFixed(1));ln.setAttribute('x2',(Math.cos(a)*out).toFixed(1));ln.setAttribute('y2',(Math.sin(a)*out).toFixed(1));ln.setAttribute('stroke','#d7a865');ln.setAttribute('stroke-width','2.2');ln.setAttribute('stroke-linecap','round');s.appendChild(ln);}var c=document.createElementNS(ns,'circle');c.setAttribute('r','4.5');c.setAttribute('fill','#ead0a0');s.appendChild(c);})();

  var toastEl=$('toast'),toastT;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show');},2600);}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  var ALL=[]; // loaded events
  var activeStatus='all';

  /* ---------- Auth ---------- */
  function showLogin(){$('loginView').hidden=false;$('dashView').hidden=true;$('userBox').hidden=true;}
  function showDash(session){var u=session.user;CURRENT=u;$('loginView').hidden=true;$('dashView').hidden=false;$('userBox').hidden=false;$('userEmail').textContent=u.email;var role=(u.app_metadata&&u.app_metadata.role)||'admin';$('manageUsersBtn').hidden=(role!=='superadmin');loadEvents();}

  sb.auth.getSession().then(function(r){ if(r.data&&r.data.session) showDash(r.data.session); else showLogin(); });

  $('loginForm').addEventListener('submit',async function(e){
    e.preventDefault();$('loginErr').hidden=true;$('loginBtn').disabled=true;$('loginBtn').textContent='מתחבר…';
    var r=await sb.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});
    $('loginBtn').disabled=false;$('loginBtn').textContent='כניסה';
    if(r.error){$('loginErr').textContent='כניסה נכשלה: '+(r.error.message||'פרטים שגויים');$('loginErr').hidden=false;return;}
    showDash(r.data.session);
  });
  $('signOutBtn').addEventListener('click',async function(){await sb.auth.signOut();ALL=[];showLogin();});
  $('refreshBtn').addEventListener('click',loadEvents);

  /* ---------- Load + render list ---------- */
  async function loadEvents(){
    $('loading').hidden=false;$('empty').hidden=true;$('list').innerHTML='';
    var r=await sb.from('events').select('*');
    $('loading').hidden=true;
    if(r.error){toast('שגיאה בטעינה: '+r.error.message);return;}
    ALL=r.data||[];
    renderStats();render();
  }
  function renderStats(){
    var counts={all:ALL.length};STATUS_ORDER.forEach(function(s){counts[s]=0;});
    ALL.forEach(function(e){if(counts[e.status]!=null)counts[e.status]++;});
    var cards=[{k:'all',label:'הכול'}].concat(STATUS_ORDER.map(function(s){return {k:s,label:STATUS[s]};}));
    $('stats').innerHTML=cards.map(function(c){return '<div class="stat'+(activeStatus===c.k?' active':'')+'" data-status="'+c.k+'"><b>'+(counts[c.k]||0)+'</b><span>'+c.label+'</span></div>';}).join('');
    [].forEach.call($('stats').children,function(el){el.addEventListener('click',function(){activeStatus=el.getAttribute('data-status');renderStats();render();});});
  }
  function fmtDate(d){if(!d)return{d:'--',m:''};var parts=d.split('-');return {d:parts[2],m:['ינו','פבר','מרץ','אפר','מאי','יוני','יולי','אוג','ספט','אוק','נוב','דצמ'][parseInt(parts[1],10)-1]||''};}
  function render(){
    var q=($('search').value||'').trim().toLowerCase();
    var sort=$('sortBy').value;
    var rows=ALL.filter(function(e){
      if(activeStatus!=='all'&&e.status!==activeStatus)return false;
      if(!q)return true;
      return [e.event_name,e.org_name,e.contact_name,e.contact_email].some(function(x){return (x||'').toLowerCase().indexOf(q)>=0;});
    });
    rows.sort(function(a,b){
      if(sort==='created_desc')return (b.created_at||'').localeCompare(a.created_at||'');
      var da=a.event_date||'9999',db=b.event_date||'9999';
      return sort==='date_desc'?db.localeCompare(da):da.localeCompare(db);
    });
    $('count').textContent=rows.length+' אירועים';
    if(!rows.length){$('empty').hidden=false;$('list').innerHTML='';return;}
    $('empty').hidden=true;
    $('list').innerHTML=rows.map(function(e){var fd=fmtDate(e.event_date);
      var meta=[e.org_name,e.contact_name,e.event_type?lab(e.event_type):''].filter(Boolean).join(' · ');
      return '<div class="row-card" data-id="'+e.id+'">'+
        '<div class="date"><div class="d">'+fd.d+'</div><div class="m">'+fd.m+'</div></div>'+
        '<div class="main"><div class="ttl">'+esc(e.event_name)+'</div><div class="meta">'+esc(meta)+'</div></div>'+
        '<span class="badge '+e.status+'">'+STATUS[e.status]+'</span></div>';
    }).join('');
    [].forEach.call($('list').children,function(el){el.addEventListener('click',function(){openEvent(el.getAttribute('data-id'));});});
  }
  $('search').addEventListener('input',render);
  $('sortBy').addEventListener('change',render);

  /* ---------- Detail ---------- */
  function kv(k,v,full){if(v==null||v==='')return'';return '<div class="pair'+(full?' full':'')+'"><span class="k">'+esc(k)+'</span><span class="v">'+esc(v)+'</span></div>';}
  function yesno(b){return b?'כן':'לא';}
  function timeRange(a,b){if(!a&&!b)return'';return (a||'—')+' – '+(b||'—');}

  async function openEvent(id){
    var ev=ALL.filter(function(e){return e.id===id;})[0];
    if(!ev)return;
    $('detail').hidden=false;document.body.style.overflow='hidden';
    $('dTitle').textContent=ev.event_name;
    $('dSub').textContent=[ev.org_name,ev.event_date].filter(Boolean).join(' · ');
    $('dBody').innerHTML='<div class="spinner"></div>';

    var sp=await sb.from('event_speakers').select('*').eq('event_id',id).order('position');
    var sc=await sb.from('schedule_items').select('*').eq('event_id',id).order('position');
    var fl=await sb.from('event_files').select('*').eq('event_id',id).order('created_at');
    var speakers=(sp.data||[]),sched=(sc.data||[]),files=(fl.data||[]);

    // group files by owner
    var bySpeaker={}, byScreen={}, general=[];
    files.forEach(function(f){
      if(f.speaker_id){ (bySpeaker[f.speaker_id]=bySpeaker[f.speaker_id]||[]).push(f); }
      else if(f.kind==='screen'&&f.screen_id){ (byScreen[f.screen_id]=byScreen[f.screen_id]||[]).push(f); }
      else general.push(f);
    });
    function fileRowHtml(f){
      var sub=(FILE_KIND[f.kind]||f.kind||'')+(f.screen_id?' · '+lab(f.screen_id):'');
      if(f.link_url) return '<div class="file-row"><div class="fic">🔗</div><div class="fmeta"><div class="fname">'+esc(f.filename||f.link_url)+'</div><div class="fsub">'+esc(sub+' · קישור חיצוני')+'</div></div><a class="btn ghost sm" href="'+esc(f.link_url)+'" target="_blank" rel="noopener">פתיחה</a></div>';
      var sub2=sub+(f.size?' · '+(f.size/1048576).toFixed(1)+'MB':'');
      if(f.storage==='b2') return '<div class="file-row"><div class="fic">☁️</div><div class="fmeta"><div class="fname">'+esc(f.filename||f.storage_path)+'</div><div class="fsub">'+esc(sub2+' · B2')+'</div></div><button class="btn ghost sm dlb2" data-key="'+esc(f.storage_path)+'">הורדה</button></div>';
      return '<div class="file-row"><div class="fic">📎</div><div class="fmeta"><div class="fname">'+esc(f.filename||f.storage_path)+'</div><div class="fsub">'+esc(sub2)+'</div></div><button class="btn ghost sm dl" data-path="'+esc(f.storage_path)+'">הורדה</button></div>';
    }
    function fileList(arr){ return (arr&&arr.length)?'<div class="files" style="margin-top:.45rem">'+arr.map(fileRowHtml).join('')+'</div>':''; }

    var html='';
    // Status + notes
    html+='<div class="sec"><h3>סטטוס וניהול</h3>';
    html+='<div class="status-row"><select id="dStatus">'+STATUS_ORDER.map(function(s){return '<option value="'+s+'"'+(ev.status===s?' selected':'')+'>'+STATUS[s]+'</option>';}).join('')+'</select>';
    html+='<button class="btn primary sm" id="dSaveStatus">עדכון סטטוס</button>';
    html+='<button class="btn danger sm" id="dDelete" style="margin-inline-start:auto">מחיקת אירוע</button></div>';
    html+='<div class="notes-row" style="margin-top:.8rem"><label class="lbl">הערות פנימיות (צוות)</label><textarea id="dNotes" placeholder="הערות לשימוש פנימי…">'+esc(ev.admin_notes||'')+'</textarea><button class="btn ghost sm" id="dSaveNotes" style="align-self:flex-start">שמירת הערות</button></div>';
    html+='</div>';

    // Event details
    html+='<div class="sec"><h3>פרטי האירוע</h3><div class="kv">'+
      kv('סוג',lab(ev.event_type))+kv('משתתפים',ev.guests)+
      kv('איש קשר',ev.contact_name)+kv('טלפון',ev.contact_phone)+kv('אימייל',ev.contact_email,true)+
      kv('תאריך',ev.event_date)+kv('התכנסות',ev.time_arrive)+kv('התחלה',ev.time_start)+kv('סיום',ev.time_end)+
      kv('חללים',[ev.use_hall?'אולם':'',ev.use_lobby?'לובי':''].filter(Boolean).join(' · '))+kv('סידור ישיבה',lab(ev.seating))+
      kv('שפת הגשה',ev.lang==='en'?'English':'עברית')+kv('הוגש בתאריך',ev.created_at?new Date(ev.created_at).toLocaleString('he-IL'):'')+
      '</div></div>';

    // Speakers
    if(speakers.length){
      html+='<div class="sec"><h3>דוברים ('+speakers.length+')</h3>';
      speakers.forEach(function(s,i){
        var det=[];if(s.topic)det.push('נושא: '+s.topic);if(s.time)det.push('שעה: '+s.time);if(s.duration)det.push('משך: '+s.duration+' דק׳');if(s.mic)det.push('מיקרופון: '+lab(s.mic));if(s.attendance)det.push(lab(s.attendance));det.push('מצגת: '+yesno(s.has_deck));if(s.note)det.push('הערה: '+s.note);
        html+='<div class="sp-card"><div class="sp-top"><span class="sp-name">'+(i+1)+'. '+esc(s.name||'(ללא שם)')+(s.role?' — '+esc(s.role):'')+'</span></div><div class="sp-det">'+esc(det.join(' · '))+'</div>'+fileList(bySpeaker[s.id])+'</div>';
      });
      html+='</div>';
    }

    // Screen content
    var SCREEN_ORDER=['hall1','hall2','hall3','hall4','lobbyTv','lobbyPortrait'];
    html+='<div class="sec"><h3>תוכן למסכים</h3><div class="kv">'+
      kv('מצב',ev.media_mode==='per'?'תוכן נפרד לכל מסך':'תוכן אחיד לכל המסכים')+
      kv('טקסט פתיחה',ev.welcome_text,true)+
      (ev.media_mode!=='per'?kv('הערה למסך אנכי',ev.unified_portrait_note,true)+kv('הערות מדיה',ev.unified_media_notes,true):'')+
      '</div>';
    SCREEN_ORDER.forEach(function(sid){ if(byScreen[sid]&&byScreen[sid].length){ html+='<div style="margin-top:.6rem"><div class="k">'+esc(lab(sid))+'</div>'+fileList(byScreen[sid])+'</div>'; } });
    html+='</div>';

    // Audio
    html+='<div class="sec"><h3>שמע ומיקרופונים</h3><div class="kv">'+
      kv('מיקרופוני יד',ev.mic_hand)+kv('מיקרופוני דש / מדונה',ev.mic_lav)+kv('פודיום',lab(ev.podium))+
      kv('קליקר',yesno(ev.clicker))+
      kv('מוזיקת רקע',yesno(ev.music))+
      (ev.music?kv('מתי',(ev.music_when||[]).map(lab).join(', '))+kv('סגנון',ev.music_style)+kv('פלייליסט',ev.music_link,true):'')+
      kv('הערות שמע',ev.audio_notes,true)+
      '</div></div>';

    // Zoom
    html+='<div class="sec"><h3>זום / היברידי</h3><div class="kv">'+
      kv('נדרש זום',yesno(ev.zoom))+
      (ev.zoom?kv('מנהל הזום',lab(ev.zoom_host))+kv('דוברים מרחוק',ev.zoom_remote)+kv('קישור',ev.zoom_link,true)+kv('דרישות',(ev.zoom_reqs||[]).map(lab).join(', '),true)+kv('הערות זום',ev.zoom_notes,true):'')+
      '</div></div>';

    // Schedule
    if(sched.length){
      html+='<div class="sec"><h3>תוכנית האירוע (לו״ז)</h3>';
      sched.forEach(function(s){html+='<div class="sched-row">'+esc((s.time||'--:--')+'  '+(s.activity||'')+(s.owner?'  ['+s.owner+']':''))+'</div>';});
      html+='</div>';
    }

    // Free notes
    if(ev.free_notes) html+='<div class="sec"><h3>הערות ובקשות מיוחדות</h3><div class="v" style="white-space:pre-wrap">'+esc(ev.free_notes)+'</div></div>';

    // General media (logo, main presentation, loop, portrait, music, anything unmatched)
    if(general.length) html+='<div class="sec"><h3>מדיה כללית</h3>'+fileList(general)+'</div>';
    if(!files.length) html+='<div class="sec"><h3>קבצים</h3><div style="color:var(--muted);font-size:.86rem">לא צורפו קבצים.</div></div>';

    $('dBody').innerHTML=html;

    // wire actions
    $('dSaveStatus').addEventListener('click',async function(){
      var ns=$('dStatus').value;var r=await sb.from('events').update({status:ns}).eq('id',id);
      if(r.error){toast('שגיאה: '+r.error.message);return;}
      ev.status=ns;var row=ALL.filter(function(x){return x.id===id;})[0];if(row)row.status=ns;toast('הסטטוס עודכן');renderStats();render();
    });
    $('dSaveNotes').addEventListener('click',async function(){
      var nn=$('dNotes').value;var r=await sb.from('events').update({admin_notes:nn}).eq('id',id);
      if(r.error){toast('שגיאה: '+r.error.message);return;}
      ev.admin_notes=nn;toast('ההערות נשמרו');
    });
    $('dDelete').addEventListener('click',async function(){
      if($('dDelete').getAttribute('data-confirm')!=='1'){$('dDelete').setAttribute('data-confirm','1');$('dDelete').textContent='לחצו שוב לאישור מחיקה';return;}
      var supaPaths=files.filter(function(f){return f.storage_path && f.storage!=='b2';}).map(function(f){return f.storage_path;});
      var b2keys=files.filter(function(f){return f.storage_path && f.storage==='b2';}).map(function(f){return f.storage_path;});
      if(supaPaths.length) await sb.storage.from(BUCKET).remove(supaPaths);
      for(var bi=0;bi<b2keys.length;bi++){ try{ await sb.functions.invoke('b2-presign',{body:{action:'delete',key:b2keys[bi]}}); }catch(e){} }
      var r=await sb.from('events').delete().eq('id',id);
      if(r.error){toast('שגיאה במחיקה: '+r.error.message);return;}
      ALL=ALL.filter(function(x){return x.id!==id;});closeDetail();renderStats();render();toast('האירוע נמחק');
    });
    [].forEach.call($('dBody').querySelectorAll('.dl'),function(btn){
      btn.addEventListener('click',async function(){
        var p=btn.getAttribute('data-path');btn.disabled=true;
        var r=await sb.storage.from(BUCKET).createSignedUrl(p,3600);btn.disabled=false;
        if(r.error||!r.data){toast('שגיאה בהורדה: '+(r.error?r.error.message:''));return;}
        window.open(r.data.signedUrl,'_blank');
      });
    });
    [].forEach.call($('dBody').querySelectorAll('.dlb2'),function(btn){
      btn.addEventListener('click',async function(){
        var key=btn.getAttribute('data-key');btn.disabled=true;
        var r=await sb.functions.invoke('b2-presign',{body:{action:'download',key:key}});btn.disabled=false;
        if(r.error||!r.data||!r.data.url){toast('שגיאה בהורדה'+(r.data&&r.data.error?': '+r.data.error:''));return;}
        window.open(r.data.url,'_blank');
      });
    });
  }
  function closeDetail(){$('detail').hidden=true;document.body.style.overflow='';}
  $('dClose').addEventListener('click',closeDetail);
  $('detail').addEventListener('click',function(e){if(e.target===$('detail'))closeDetail();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('detail').hidden)closeDetail();});

  /* ---------- Manage admins (super-admin only) ---------- */
  var CURRENT=null;
  function openUsers(){$('usersOverlay').hidden=false;document.body.style.overflow='hidden';loadUsers();}
  function closeUsers(){$('usersOverlay').hidden=true;document.body.style.overflow='';}
  $('manageUsersBtn').addEventListener('click',openUsers);
  $('usersClose').addEventListener('click',closeUsers);
  $('usersOverlay').addEventListener('click',function(e){if(e.target===$('usersOverlay'))closeUsers();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('usersOverlay').hidden)closeUsers();});

  async function loadUsers(){
    $('usersList').innerHTML='<div class="spinner"></div>';
    var r=await sb.functions.invoke('admin-users',{body:{action:'list'}});
    if(r.error||!r.data||!r.data.users){$('usersList').innerHTML='<div style="color:#c0603f">שגיאה בטעינת המשתמשים'+(r.data&&r.data.error?': '+esc(r.data.error):'')+'</div>';return;}
    var users=r.data.users.sort(function(a,b){return (a.email||'').localeCompare(b.email||'');});
    $('usersList').innerHTML=users.map(function(u){
      var isSelf=CURRENT&&u.id===CURRENT.id;
      var last=u.last_sign_in_at?new Date(u.last_sign_in_at).toLocaleDateString('he-IL'):'טרם התחבר';
      return '<div class="file-row"><div class="fmeta"><div class="fname">'+esc(u.email)+(isSelf?' · אתה':'')+'</div><div class="fsub">כניסה אחרונה: '+esc(last)+'</div></div>'+
        '<select class="u-role" data-id="'+esc(u.id)+'"'+(isSelf?' disabled':'')+'><option value="admin"'+(u.role!=='superadmin'?' selected':'')+'>מנהל</option><option value="superadmin"'+(u.role==='superadmin'?' selected':'')+'>סופר-מנהל</option></select>'+
        '<button class="btn ghost sm u-email" data-id="'+esc(u.id)+'" data-email="'+esc(u.email)+'">אימייל</button>'+
        '<button class="btn ghost sm u-pass" data-id="'+esc(u.id)+'">סיסמה</button>'+
        (isSelf?'':'<button class="btn danger sm u-del" data-id="'+esc(u.id)+'">מחיקה</button>')+'</div>';
    }).join('');
    [].forEach.call($('usersList').querySelectorAll('.u-role'),function(sel){
      sel.addEventListener('change',async function(){
        sel.disabled=true;
        var r2=await sb.functions.invoke('admin-users',{body:{action:'setrole',id:sel.getAttribute('data-id'),role:sel.value}});
        sel.disabled=false;
        toast((r2.error||(r2.data&&r2.data.error))?'שגיאה בעדכון התפקיד':'התפקיד עודכן');
      });
    });
    [].forEach.call($('usersList').querySelectorAll('.u-del'),function(btn){
      btn.addEventListener('click',async function(){
        if(btn.getAttribute('data-confirm')!=='1'){btn.setAttribute('data-confirm','1');btn.textContent='לחץ שוב לאישור';return;}
        btn.disabled=true;
        var r2=await sb.functions.invoke('admin-users',{body:{action:'delete',id:btn.getAttribute('data-id')}});
        if(r2.error||(r2.data&&r2.data.error)){toast('שגיאה: '+((r2.data&&r2.data.error)||'מחיקה נכשלה'));btn.disabled=false;btn.textContent='מחיקה';return;}
        toast('המנהל נמחק');loadUsers();
      });
    });
    [].forEach.call($('usersList').querySelectorAll('.u-email'),function(btn){
      btn.addEventListener('click',async function(){
        var ne=window.prompt('אימייל חדש:', btn.getAttribute('data-email')||'');
        if(ne===null)return; ne=ne.trim().toLowerCase();
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ne)){toast('אימייל לא תקין');return;}
        btn.disabled=true;
        var r2=await sb.functions.invoke('admin-users',{body:{action:'setemail',id:btn.getAttribute('data-id'),email:ne}});
        btn.disabled=false;
        if(r2.error||(r2.data&&r2.data.error)){toast('שגיאה: '+((r2.data&&r2.data.error)||'עדכון נכשל'));return;}
        toast('האימייל עודכן ✓');loadUsers();
      });
    });
    [].forEach.call($('usersList').querySelectorAll('.u-pass'),function(btn){
      btn.addEventListener('click',async function(){
        var np=window.prompt('סיסמה חדשה (8+ תווים):');
        if(np===null)return;
        if(np.length<8){toast('הסיסמה חייבת להכיל 8+ תווים');return;}
        btn.disabled=true;
        var r2=await sb.functions.invoke('admin-users',{body:{action:'setpassword',id:btn.getAttribute('data-id'),password:np}});
        btn.disabled=false;
        toast((r2.error||(r2.data&&r2.data.error))?'שגיאה בעדכון הסיסמה':'הסיסמה עודכנה ✓');
      });
    });
  }

  $('nuAdd').addEventListener('click',async function(){
    var email=($('nuEmail').value||'').trim(), pass=$('nuPass').value||'', role=$('nuRole').value;
    $('nuMsg').style.color='var(--muted)';$('nuMsg').textContent='מוסיף…';
    var r=await sb.functions.invoke('admin-users',{body:{action:'create',email:email,password:pass,role:role}});
    if(r.error||(r.data&&r.data.error)){$('nuMsg').style.color='#c0603f';$('nuMsg').textContent='שגיאה: '+((r.data&&r.data.error)||'ההוספה נכשלה');return;}
    $('nuMsg').style.color='var(--ok)';$('nuMsg').textContent='המנהל נוסף בהצלחה ✓';
    $('nuEmail').value='';$('nuPass').value='';loadUsers();
  });
})();
