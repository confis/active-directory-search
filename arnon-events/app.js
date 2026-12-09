(function(){
  "use strict";
  var SB_URL='https://bsqwseurljepckllgbhw.supabase.co';
  var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzcXdzZXVybGplcGNrbGxnYmh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNzIyNTMsImV4cCI6MjExMTY0ODI1M30.XeF3kGKdiYuaIDyMV1a-0TddHIp0vAzVzyHzm_CXQxw';
  var sb = window.supabase.createClient(SB_URL, SB_KEY);
  var BUCKET='event-media';

  var form=document.getElementById('eventForm');
  var $=function(id){return document.getElementById(id);};

  /* ---------- i18n ---------- */
  var STR={
    he:{
      eyebrow:"טופס הפקת אירוע", h1:"בואו נתכנן את האירוע שלכם",
      sub:"מלאו את פרטי האירוע, הדוברים, המצגות והתוכן למסכים, וההגדרות הטכניות. כל השדות פתוחים לשינוי בין אירוע לאירוע — מלאו רק את מה שרלוונטי עבורכם, ובסוף ההגשה תישלח ישירות אלינו.",
      th_dark:"מצב כהה", th_light:"מצב בהיר",
      s1:"פרטי האירוע", s1h:"המידע הבסיסי שעוזר לנו להיערך מראש",
      f_evName:"שם האירוע", ph_evName:"לדוגמה: כנס לקוחות שנתי", f_org:"שם הארגון / הלקוח", ph_org:"שם החברה",
      f_evType:"סוג האירוע", opt_choose:"בחרו…",
      ev_conf:"כנס", ev_lecture:"הרצאה", ev_launch:"השקת מוצר", ev_panel:"פאנל / שיח", ev_training:"הכשרה / סדנה", ev_ceremony:"טקס", ev_board:"ישיבת הנהלה", ev_customer:"אירוע לקוחות", ev_other:"אחר",
      f_contact:"איש קשר", ph_fullname:"שם מלא", f_phone:"טלפון", f_email:"אימייל",
      f_date:"תאריך האירוע", f_arrive:"שעת הגעת צוות / התכנסות", f_start:"שעת התחלה", f_end:"שעת סיום משוערת", n_until21:"עד 21:00",
      f_guests:"מספר משתתפים משוער", ph_guests:"לדוגמה: 80",
      s2:"חללים", s2h:"באילו חללים תעשו שימוש וכיצד לסדר אותם",
      f_spaces:"חללים נדרשים", pill_hall:"אולם האירועים · 4 מסכים", pill_lobby:"לובי · טלוויזיה + מסך אנכי",
      f_seating:"סידור ישיבה באולם", seat_theater:"תיאטרון (שורות)", seat_classroom:"כיתה (שולחנות)", seat_u:"פרסה / U", seat_stand:"עמידה / קוקטייל", seat_other:"אחר",
      s3:"דוברים ומצגות", s3h:"הוסיפו שורה לכל דובר — לפי הסדר המתוכנן", btn_addSpeaker:"＋ הוספת דובר",
      sp_tag:"דובר #", f_spName:"שם הדובר", f_spRole:"תפקיד", ph_spRole:"לדוגמה: מנכ״ל", f_spTopic:"נושא ההרצאה", ph_spTopic:"כותרת / נושא", f_spTime:"שעת התחלה", f_spDur:"משך (דקות)",
      f_spMic:"מיקרופון מועדף", mic_hand:"מיקרופון יד", mic_lav:"מיקרופון דש / מדונה", mic_pod:"פודיום", mic_none:"ללא",
      f_spZoom:"השתתפות", att_person:"נוכח פיזית", att_remote:"מרחוק (זום)",
      sp_hasdeck:"יש מצגת לדובר זה", f_spDeck:"קובץ המצגת", f_spNote:"הערה", ph_spNote:"בקשות מיוחדות לדובר זה",
      s4:"תוכן ומדיה למסכים", s4h:"6 מסכים: 4 באולם (16:9), טלוויזיה בלובי (16:9) ומסך אנכי בלובי (823×1080)",
      f_mediaMode:"איך לנהל את התוכן?", mode_uni:"תוכן אחיד לכל המסכים", mode_per:"תוכן נפרד לכל מסך",
      media_note:"ניתן להציג מדיה שונה על עד 3 מסכים באולם (כל אחד עם תוכן אחר); מעבר לכך המסכים יציגו תוכן זהה. גם בתוכן אחיד — המסך האנכי בלובי מקבל נכס ייעודי, כי יחס הממדים שלו שונה.",
      f_welcome:'טקסט מסך פתיחה / "ברוכים הבאים"', ph_welcome:"לדוגמה: ברוכים הבאים · כנס הלקוחות 2026",
      uni_title:"נכסים למסכי 16:9 (4 מסכי אולם + טלוויזיית לובי)", f_logo:"לוגו / שקופית פתיחה", f_mainDeck:"מצגת ראשית", f_loop:"וידאו / לופ רקע (אופציונלי)",
      uni_portrait:"מסך אנכי בלובי", f_portraitAsset:"נכס אנכי (תמונה / וידאו)", f_portraitNote:"הערה למסך האנכי", ph_portraitNote:"תוכן, טקסט או הנחיה",
      f_mediaNotes:"הערות כלליות למדיה", ph_mediaNotes:"סדר הצגה, מעברים, מתי להחליף שקופית וכו׳",
      choose_file:"בחרו קובץ", choose_files:"בחרו קבצים", or_link:"או הדבק קישור (Drive / Dropbox)…",
      mirror14:"מסכים 1 ו-4 (אולם): תוכן זהה", err_ratio:"המדיה אינה מתאימה למידות המסך — נדרש יחס ",
      sc_contentType:"סוג תוכן", sc_mediaFile:"קובץ מדיה", sc_note:"הערה", ph_scNote:"תוכן / הנחיה למסך זה",
      ct_welcome:"שקופית פתיחה / ברוכים הבאים", ct_logo:"לוגו", ct_deck:"מצגת", ct_video:"וידאו / לופ", ct_bg:"תמונת רקע", ct_none:"ללא תוכן",
      scr_hall1:"אולם · מסך 1", scr_hall2:"אולם · מסך 2", scr_hall3:"אולם · מסך 3", scr_hall4:"אולם · מסך 4", scr_lobbyTv:"לובי · טלוויזיה", scr_lobbyPortrait:"לובי · מסך אנכי",
      s5:"שמע, מיקרופונים ומוזיקה", s5h:"זמין במקום: 8 מיקרופוני יד · 2 מיקרופוני דש (מדונות) · קליקר למצגות",
      f_handheld:"מיקרופוני יד", n_upto8:"(עד 8)", f_lav:"מיקרופוני דש / מדונה", n_upto2:"(עד 2)", f_podium:"פודיום", pod_req:"נדרש", pod_no:"לא נדרש",
      f_accessories:"אביזרי מצגת", pill_clicker:"קליקר למעבר שקופיות", pill_conf:"מסך תצוגה חוזרת (Confidence) לדובר",
      pill_music:"מוזיקת רקע", f_musicWhen:"מתי להשמיע", mw_arrival:"כניסה / התכנסות", mw_breaks:"הפסקות", mw_exit:"יציאה",
      f_musicStyle:"סגנון / אווירה", ph_musicStyle:"לדוגמה: לאונג׳ שקט, ג׳אז", f_musicLink:"קישור לפלייליסט (Spotify / YouTube)",
      f_musicFile:"או העלאת קבצי מוזיקה", f_audioNotes:"הערות שמע", ph_audioNotes:"בקשות מיוחדות, חיבור למחשב נגינה, מיקום רמקולים וכו׳",
      s6:"זום / אירוע היברידי", s6h:"שידור והשתתפות מרחוק באולם", pill_zoom:"נדרש זום / שידור מרחוק",
      f_zoomHost:"מי מנהל את הזום", zh_crew:"הצוות שלכם (ארנון)", zh_client:"אנחנו (הלקוח)",
      f_remoteSp:"מספר דוברים מרחוק", f_zoomLink:"קישור לפגישת הזום", f_broadcast:"דרישות שידור",
      zr_share:"שיתוף המצגת לזום", zr_show:"הצגת משתתפי הזום באולם", zr_record:"הקלטת המפגש",
      f_zoomNotes:"הערות זום", ph_zoomNotes:"שעת פתיחת החדר, מנחה טכני, בדיקת חיבור מראש וכו׳",
      s7:"תוכנית האירוע (לו״ז)", s7h:"אופציונלי — פירוט סדר היום לפי שעות", btn_addRow:"＋ הוספת שורה ללו״ז",
      rw_tag:"סעיף", rw_time:"שעה", rw_act:"פעילות", ph_rwAct:"לדוגמה: דברי פתיחה", rw_who:"אחראי / דובר", ph_rwWho:"שם",
      s8:"הערות ובקשות מיוחדות", s8h:"כל דבר נוסף שחשוב שנדע", ph_freeNotes:"דרישות הנגשה, תאורה, צילום, מיתוג נוסף, ספק חיצוני, רגישויות בזמנים — כתבו בחופשיות",
      actMsg:"בסיום הטופס, ההגשה והקבצים יישלחו ישירות אלינו.", btn_reset:"איפוס טופס", btn_submit:"שליחת הטופס ▸",
      footer:"טופס הפקת אירוע · אולם ולובי ארנון. השדות נשמרים אוטומטית במכשיר שלכם עד לשליחה.",
      sheet_title:"סיכום האירוע", btn_close:"סגירה", btn_copy:"העתקת הסיכום",
      sub_saving:"שומר את ההגשה…", sub_uploading:"מעלה קבצים", sub_files:"קבצים",
      success_title:"ההגשה נשלחה!", success_msg:"תודה — קיבלנו את פרטי האירוע. נחזור אליכם לאישור.", success_ref:"מספר אסמכתא",
      btn_copySummary:"העתקת סיכום", btn_new:"הגשה חדשה",
      toast_copied:"הסיכום הועתק ✓", toast_copyManual:"בחרו את הטקסט והעתיקו ידנית", toast_reset:"הטופס אופס", toast_endLimit:"שעת הסיום מוגבלת עד 21:00",
      err_submit:"שגיאה בשליחה: ", err_fileBig:"קובץ חורג מ-50MB: ", err_b2cfg:"העלאת הקובץ הגדול נכשלה (שירות האחסון לקבצים גדולים עדיין לא מחובר). בינתיים העלו אותו ל-Drive והדביקו קישור.",
      sm_title:"סיכום הפקת אירוע — אולם ולובי ארנון", sm_speakers:"דוברים", sm_noName:"(ללא שם)",
      sm_topic:"נושא", sm_time:"שעה", sm_dur:"משך", sm_min:"דק׳", sm_mic:"מיקרופון", sm_deck:"מצגת", sm_yes:"כן", sm_no:"לא", sm_note:"הערה",
      sm_mode:"מצב", sm_welcome:"טקסט פתיחה", sm_logo:"לוגו / פתיחה", sm_mainDeck:"מצגת ראשית", sm_video:"וידאו / לופ", sm_portrait:"מסך אנכי", sm_noFile:"(ללא קובץ)", sm_mediaNotes:"הערות מדיה", sm_file:"קובץ",
      sm_handheld:"מיקרופוני יד", sm_lav:"מיקרופוני דש / מדונה", sm_podium:"פודיום", sm_clicker:"קליקר למצגות", sm_conf:"מסך Confidence", sm_music:"מוזיקת רקע", sm_when:"מתי", sm_style:"סגנון", sm_playlist:"פלייליסט", sm_files:"קבצים", sm_audioNotes:"הערות שמע",
      sm_zoomReq:"נדרש זום", sm_zoomHost:"מנהל הזום", sm_remote:"דוברים מרחוק", sm_link:"קישור", sm_reqs:"דרישות", sm_zoomNotes:"הערות זום",
      sm_contact:"איש קשר", sm_org:"ארגון / לקוח", sm_type:"סוג", sm_phone:"טלפון", sm_email:"אימייל", sm_date:"תאריך", sm_arrive:"התכנסות", sm_start:"התחלה", sm_end:"סיום", sm_guests:"משתתפים", sm_spacesLabel:"חללים", sm_seating:"סידור ישיבה",
      sm_generated:"הופק מתוך טופס הפקת האירוע"
    },
    en:{
      eyebrow:"Event Production Form", h1:"Let's plan your event",
      sub:"Fill in the event details, speakers, presentations and screen content, and the technical setup. Every field changes from event to event — complete only what's relevant, and your submission is sent straight to us.",
      th_dark:"Dark mode", th_light:"Light mode",
      s1:"Event details", s1h:"The basics that help us prepare in advance",
      f_evName:"Event name", ph_evName:"e.g. Annual Customer Conference", f_org:"Organization / client", ph_org:"Company name",
      f_evType:"Event type", opt_choose:"Choose…",
      ev_conf:"Conference", ev_lecture:"Lecture", ev_launch:"Product launch", ev_panel:"Panel / talk", ev_training:"Training / workshop", ev_ceremony:"Ceremony", ev_board:"Board meeting", ev_customer:"Customer event", ev_other:"Other",
      f_contact:"Contact", ph_fullname:"Full name", f_phone:"Phone", f_email:"Email",
      f_date:"Event date", f_arrive:"Crew arrival / gathering", f_start:"Start time", f_end:"Estimated end time", n_until21:"until 21:00",
      f_guests:"Estimated attendees", ph_guests:"e.g. 80",
      s2:"Spaces", s2h:"Which spaces you'll use and how to set them up",
      f_spaces:"Required spaces", pill_hall:"Main hall · 4 screens", pill_lobby:"Lobby · TV + vertical screen",
      f_seating:"Hall seating", seat_theater:"Theater (rows)", seat_classroom:"Classroom (tables)", seat_u:"U-shape", seat_stand:"Standing / cocktail", seat_other:"Other",
      s3:"Speakers & presentations", s3h:"Add a row for each speaker — in planned order", btn_addSpeaker:"＋ Add speaker",
      sp_tag:"Speaker #", f_spName:"Speaker name", f_spRole:"Title", ph_spRole:"e.g. CEO", f_spTopic:"Talk topic", ph_spTopic:"Title / subject", f_spTime:"Start time", f_spDur:"Duration (min)",
      f_spMic:"Preferred mic", mic_hand:"Handheld mic", mic_lav:"Lavalier mic", mic_pod:"Podium", mic_none:"None",
      f_spZoom:"Attendance", att_person:"In person", att_remote:"Remote (Zoom)",
      sp_hasdeck:"This speaker has a presentation", f_spDeck:"Presentation file", f_spNote:"Note", ph_spNote:"Special requests for this speaker",
      s4:"Screen content & media", s4h:"6 screens: 4 in the hall (16:9), lobby TV (16:9) and a vertical lobby screen (823×1080)",
      f_mediaMode:"How to manage content?", mode_uni:"Same content on all screens", mode_per:"Separate content per screen",
      media_note:"Different media can be shown on up to 3 hall screens (each with its own content); beyond that, screens show identical content. Even with unified content, the vertical lobby screen gets a dedicated asset, because its aspect ratio is different.",
      f_welcome:'Welcome screen text', ph_welcome:"e.g. Welcome · Customer Conference 2026",
      uni_title:"Assets for 16:9 screens (4 hall + lobby TV)", f_logo:"Logo / opening slide", f_mainDeck:"Main presentation", f_loop:"Background video / loop (optional)",
      uni_portrait:"Vertical lobby screen", f_portraitAsset:"Vertical asset (image / video)", f_portraitNote:"Note for the vertical screen", ph_portraitNote:"Content, text or direction",
      f_mediaNotes:"General media notes", ph_mediaNotes:"Display order, transitions, when to change slides, etc.",
      choose_file:"Choose file", choose_files:"Choose files", or_link:"Or paste a link (Drive / Dropbox)…",
      mirror14:"Hall screens 1 & 4: same content", err_ratio:"Media doesn't fit the screen dimensions — required ratio ",
      sc_contentType:"Content type", sc_mediaFile:"Media file", sc_note:"Note", ph_scNote:"Content / direction for this screen",
      ct_welcome:"Opening slide / welcome", ct_logo:"Logo", ct_deck:"Presentation", ct_video:"Video / loop", ct_bg:"Background image", ct_none:"No content",
      scr_hall1:"Hall · Screen 1", scr_hall2:"Hall · Screen 2", scr_hall3:"Hall · Screen 3", scr_hall4:"Hall · Screen 4", scr_lobbyTv:"Lobby · TV", scr_lobbyPortrait:"Lobby · Vertical screen",
      s5:"Audio, mics & music", s5h:"Available on site: 8 handheld mics · 2 lavalier mics · presentation clicker",
      f_handheld:"Handheld mics", n_upto8:"(up to 8)", f_lav:"Lavalier mics", n_upto2:"(up to 2)", f_podium:"Podium", pod_req:"Required", pod_no:"Not needed",
      f_accessories:"Presentation accessories", pill_clicker:"Slide clicker", pill_conf:"Confidence monitor for speaker",
      pill_music:"Background music", f_musicWhen:"When to play", mw_arrival:"Arrival / gathering", mw_breaks:"Breaks", mw_exit:"Exit",
      f_musicStyle:"Style / mood", ph_musicStyle:"e.g. quiet lounge, jazz", f_musicLink:"Playlist link (Spotify / YouTube)",
      f_musicFile:"Or upload music files", f_audioNotes:"Audio notes", ph_audioNotes:"Special requests, connecting a playback laptop, speaker placement, etc.",
      s6:"Zoom / hybrid event", s6h:"Remote broadcast and participation in the hall", pill_zoom:"Zoom / remote broadcast required",
      f_zoomHost:"Who runs Zoom", zh_crew:"Your crew (Arnon)", zh_client:"We (the client)",
      f_remoteSp:"Remote speakers", f_zoomLink:"Zoom meeting link", f_broadcast:"Broadcast requirements",
      zr_share:"Share presentation to Zoom", zr_show:"Show Zoom participants in hall", zr_record:"Record session",
      f_zoomNotes:"Zoom notes", ph_zoomNotes:"Room open time, technical host, connection test in advance, etc.",
      s7:"Event schedule (run of show)", s7h:"Optional — agenda by time", btn_addRow:"＋ Add schedule row",
      rw_tag:"Item", rw_time:"Time", rw_act:"Activity", ph_rwAct:"e.g. Opening remarks", rw_who:"Owner / speaker", ph_rwWho:"Name",
      s8:"Notes & special requests", s8h:"Anything else we should know", ph_freeNotes:"Accessibility needs, lighting, photography, extra branding, external vendor, timing sensitivities — write freely",
      actMsg:"When you finish, your submission and files are sent straight to us.", btn_reset:"Reset form", btn_submit:"Submit form ▸",
      footer:"Event production form · Arnon hall & lobby. Fields are saved automatically on your device until you send.",
      sheet_title:"Event summary", btn_close:"Close", btn_copy:"Copy summary",
      sub_saving:"Saving your submission…", sub_uploading:"Uploading files", sub_files:"files",
      success_title:"Submission sent!", success_msg:"Thank you — we received your event details and will get back to you to confirm.", success_ref:"Reference",
      btn_copySummary:"Copy summary", btn_new:"New submission",
      toast_copied:"Summary copied ✓", toast_copyManual:"Select the text and copy manually", toast_reset:"Form reset", toast_endLimit:"End time is limited to 21:00",
      err_submit:"Submit error: ", err_fileBig:"File exceeds 50MB: ", err_b2cfg:"Large-file upload failed (large-file storage isn't connected yet). For now upload it to Drive and paste a link.",
      sm_title:"Event Production Summary — Arnon Hall & Lobby", sm_speakers:"Speakers", sm_noName:"(no name)",
      sm_topic:"Topic", sm_time:"Time", sm_dur:"Duration", sm_min:"min", sm_mic:"Mic", sm_deck:"Presentation", sm_yes:"Yes", sm_no:"No", sm_note:"Note",
      sm_mode:"Mode", sm_welcome:"Welcome text", sm_logo:"Logo / opening", sm_mainDeck:"Main presentation", sm_video:"Video / loop", sm_portrait:"Vertical screen", sm_noFile:"(no file)", sm_mediaNotes:"Media notes", sm_file:"File",
      sm_handheld:"Handheld mics", sm_lav:"Lavalier mics", sm_podium:"Podium", sm_clicker:"Slide clicker", sm_conf:"Confidence monitor", sm_music:"Background music", sm_when:"When", sm_style:"Style", sm_playlist:"Playlist", sm_files:"Files", sm_audioNotes:"Audio notes",
      sm_zoomReq:"Zoom required", sm_zoomHost:"Zoom host", sm_remote:"Remote speakers", sm_link:"Link", sm_reqs:"Requirements", sm_zoomNotes:"Zoom notes",
      sm_contact:"Contact", sm_org:"Organization / client", sm_type:"Type", sm_phone:"Phone", sm_email:"Email", sm_date:"Date", sm_arrive:"Gathering", sm_start:"Start", sm_end:"End", sm_guests:"Attendees", sm_spacesLabel:"Spaces", sm_seating:"Seating",
      sm_generated:"Generated from the event production form"
    }
  };
  var cur='he';
  function t(k){ var d=STR[cur]; return (d&&d[k]!=null)?d[k]:k; }

  /* ---------- Logo ---------- */
  (function(){ var sb2=$('sunburst'); if(!sb2)return; var ns='http://www.w3.org/2000/svg',n=24,i;
    for(i=0;i<n;i++){ var a=(i/n)*Math.PI*2,ev=(i%2===0),inr=ev?9:15,out=ev?47:39,ln=document.createElementNS(ns,'line');
      ln.setAttribute('x1',(Math.cos(a)*inr).toFixed(1));ln.setAttribute('y1',(Math.sin(a)*inr).toFixed(1));
      ln.setAttribute('x2',(Math.cos(a)*out).toFixed(1));ln.setAttribute('y2',(Math.sin(a)*out).toFixed(1));
      ln.setAttribute('stroke','#d7a865');ln.setAttribute('stroke-width','2.2');ln.setAttribute('stroke-linecap','round');sb2.appendChild(ln);}
    var c=document.createElementNS(ns,'circle');c.setAttribute('r','4.5');c.setAttribute('fill','#ead0a0');sb2.appendChild(c);
  })();

  /* ---------- Theme ---------- */
  var root=document.documentElement;
  function applyThemeLabel(){ var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches);
    $('themeLbl').textContent=dark?t('th_light'):t('th_dark'); $('themeIcon').textContent=dark?'☀':'◐'; }
  try{var tp=localStorage.getItem('arnonTheme');if(tp)root.setAttribute('data-theme',tp);}catch(e){}
  $('themeBtn').addEventListener('click',function(){var c=root.getAttribute('data-theme');var dark=c==='dark'||(!c&&matchMedia('(prefers-color-scheme:dark)').matches);var nx=dark?'light':'dark';root.setAttribute('data-theme',nx);try{localStorage.setItem('arnonTheme',nx);}catch(e){}applyThemeLabel();});

  /* ---------- Language ---------- */
  function applyLang(){var d=STR[cur];
    document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(d[k]!=null)el.textContent=d[k];});
    document.querySelectorAll('[data-ph]').forEach(function(el){var k=el.getAttribute('data-ph');if(d[k]!=null)el.placeholder=d[k];});
    var ltr=cur==='en';
    document.querySelector('.app').setAttribute('dir',ltr?'ltr':'rtl');
    document.querySelectorAll('.sheet').forEach(function(s){s.setAttribute('dir',ltr?'ltr':'rtl');});
    var st=$('summaryText'); if(st) st.style.direction=ltr?'ltr':'rtl';
    document.documentElement.lang=cur; document.documentElement.dir=ltr?'ltr':'rtl';
    $('langLbl').textContent=cur==='he'?'English':'עברית'; applyThemeLabel();
    try{localStorage.setItem('arnonLang',cur);}catch(e){}
  }
  try{var lp=localStorage.getItem('arnonLang');if(lp==='en'||lp==='he')cur=lp;}catch(e){}
  $('langBtn').addEventListener('click',function(){cur=(cur==='he'?'en':'he');applyLang();});

  /* ---------- Toast ---------- */
  var toastEl=$('toast'),toastT;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show');},2600);}

  /* ---------- File names + screen-dimension validation ---------- */
  var SUPA_MAX=52428800;
  function fileRatio(file){
    return new Promise(function(resolve){
      if(/^image\//.test(file.type)){
        var u=URL.createObjectURL(file),img=new Image();
        img.onload=function(){resolve(img.naturalWidth/img.naturalHeight);URL.revokeObjectURL(u);};
        img.onerror=function(){resolve(null);URL.revokeObjectURL(u);};
        img.src=u;
      } else if(/^video\//.test(file.type)){
        var u2=URL.createObjectURL(file),v=document.createElement('video');
        v.onloadedmetadata=function(){resolve(v.videoWidth/v.videoHeight);URL.revokeObjectURL(u2);};
        v.onerror=function(){resolve(null);URL.revokeObjectURL(u2);};
        v.src=u2;
      } else resolve(null);
    });
  }
  form.addEventListener('change',async function(e){
    var el=e.target;
    if(el&&el.type==='file'){
      var req=parseFloat(el.getAttribute('data-ratio')||'');
      if(req && el.files && el.files.length){
        for(var i=0;i<el.files.length;i++){
          var r=await fileRatio(el.files[i]);
          if(r!=null && Math.abs(r-req)/req>0.05){ toast(t('err_ratio')+el.getAttribute('data-dimlabel')); el.value=''; break; }
        }
      }
      var box=el.closest('.file')&&el.closest('.file').querySelector('.names');
      if(box){ box.textContent = (el.files&&el.files.length)?[].map.call(el.files,function(f){return '✓ '+f.name;}).join('   '):''; }
    }
    scheduleSave();
  });
  form.addEventListener('input',scheduleSave);
  $('tEnd').addEventListener('change',function(){if(this.value&&this.value>'21:00'){this.value='21:00';toast(t('toast_endLimit'));}});

  /* ---------- Reveals ---------- */
  function syncReveals(){var per=$('modePer').checked;$('perMedia').hidden=!per;$('unifiedMedia').hidden=per;$('musicBox').hidden=!$('music').checked;$('zoomBox').hidden=!$('zoom').checked;}
  ['modePer','modeUnified','music','zoom'].forEach(function(id){$(id).addEventListener('change',syncReveals);});
  $('mirror14').addEventListener('change',function(){ var h4=document.querySelector('.screen[data-screen-id="hall4"]'); if(h4) h4.style.display=this.checked?'none':''; });

  /* ---------- Screens ---------- */
  var SCREENS=[{id:'hall1',key:'scr_hall1',dim:'16:9',ic:'🖥️'},{id:'hall2',key:'scr_hall2',dim:'16:9',ic:'🖥️'},{id:'hall3',key:'scr_hall3',dim:'16:9',ic:'🖥️'},{id:'hall4',key:'scr_hall4',dim:'16:9',ic:'🖥️'},{id:'lobbyTv',key:'scr_lobbyTv',dim:'16:9',ic:'📺'},{id:'lobbyPortrait',key:'scr_lobbyPortrait',dim:'823×1080',ic:'📱'}];
  var CONTENT_KEYS=['ct_welcome','ct_logo','ct_deck','ct_video','ct_bg','ct_none'];
  (function(){var grid=$('screensGrid');SCREENS.forEach(function(s){
    var opts=CONTENT_KEYS.map(function(k){return '<option value="'+k+'" data-i18n="'+k+'">'+STR.he[k]+'</option>';}).join('');
    var el=document.createElement('div');el.className='screen';el.setAttribute('data-screen-id',s.id);el.setAttribute('data-screen-key',s.key);el.setAttribute('data-dim',s.dim);
    el.innerHTML='<div class="sh"><span class="ico">'+s.ic+'</span><b data-i18n="'+s.key+'">'+STR.he[s.key]+'</b><span class="dim">'+s.dim+'</span></div>'+
      '<div class="field"><label class="lbl" data-i18n="sc_contentType">סוג תוכן</label><select class="sc-type">'+opts+'</select></div>'+
      '<div class="file" style="margin-top:.6rem"><label class="lbl" for="file_'+s.id+'" data-i18n="sc_mediaFile">קובץ מדיה</label>'+
      '<label class="drop" for="file_'+s.id+'"><span class="ic">⬆️</span><span class="txt"><b data-i18n="choose_file">בחרו קובץ</b> <span class="dim">'+s.dim+'</span></span></label>'+
      '<input type="file" id="file_'+s.id+'" class="sc-file" accept="image/*,video/*,.pdf,.ppt,.pptx" data-ratio="'+(s.dim==='16:9'?'1.7778':'0.762')+'" data-dimlabel="'+s.dim+'"><div class="names"></div><input type="url" class="linkin sc-link" data-ph="or_link" placeholder="או הדבק קישור (Drive / Dropbox)…"></div>'+
      '<div class="field" style="margin-top:.6rem"><label class="lbl" data-i18n="sc_note">הערה</label><input class="sc-note" data-ph="ph_scNote" placeholder=""></div>';
    grid.appendChild(el);
  });})();

  /* ---------- Speakers ---------- */
  var speakerList=$('speakerList'),spCount=0;
  var MIC_KEYS=['mic_hand','mic_lav','mic_pod','mic_none'],ATT_KEYS=['att_person','att_remote'];
  function addSpeaker(){spCount++;
    var mic=MIC_KEYS.map(function(k){return '<option value="'+k+'" data-i18n="'+k+'">'+STR.he[k]+'</option>';}).join('');
    var att=ATT_KEYS.map(function(k){return '<option value="'+k+'" data-i18n="'+k+'">'+STR.he[k]+'</option>';}).join('');
    var el=document.createElement('div');el.className='item speaker';
    el.innerHTML='<div class="item-head"><span class="tag"><span data-i18n="sp_tag">דובר #</span><span class="sp-i">'+spCount+'</span></span><button type="button" class="del">✕</button></div>'+
      '<div class="grid">'+
      '<div class="field"><label class="lbl" data-i18n="f_spName">שם הדובר</label><input class="sp-name" data-ph="ph_fullname" placeholder=""></div>'+
      '<div class="field"><label class="lbl" data-i18n="f_spRole">תפקיד</label><input class="sp-role" data-ph="ph_spRole" placeholder=""></div>'+
      '<div class="field full"><label class="lbl" data-i18n="f_spTopic">נושא ההרצאה</label><input class="sp-topic" data-ph="ph_spTopic" placeholder=""></div>'+
      '<div class="field"><label class="lbl" data-i18n="f_spTime">שעת התחלה</label><input class="sp-time" type="time"></div>'+
      '<div class="field"><label class="lbl" data-i18n="f_spDur">משך (דקות)</label><input class="sp-dur" type="number" min="0" inputmode="numeric" placeholder="20"></div>'+
      '<div class="field"><label class="lbl" data-i18n="f_spMic">מיקרופון מועדף</label><select class="sp-mic">'+mic+'</select></div>'+
      '<div class="field"><label class="lbl" data-i18n="f_spZoom">השתתפות</label><select class="sp-zoom">'+att+'</select></div>'+
      '<div class="field full"><div class="choices"><label class="pill"><input type="checkbox" class="sp-hasdeck"><span data-i18n="sp_hasdeck">יש מצגת לדובר זה</span></label></div></div>'+
      '<div class="field full sp-deckwrap" hidden><div class="file"><label class="lbl" data-i18n="f_spDeck">קובץ המצגת</label>'+
      '<label class="drop"><span class="ic">📊</span><span class="txt"><b data-i18n="choose_file">בחרו קובץ</b> <span class="note2">PPTX / PDF</span></span>'+
      '<input type="file" class="sp-deck" accept=".pdf,.ppt,.pptx,.key"></label><div class="names"></div><input type="url" class="linkin sp-decklink" data-ph="or_link" placeholder="או הדבק קישור (Drive / Dropbox)…"></div></div>'+
      '<div class="field full"><label class="lbl" data-i18n="f_spNote">הערה</label><input class="sp-note" data-ph="ph_spNote" placeholder=""></div>'+
      '</div>';
    speakerList.appendChild(el);return el;
  }
  speakerList.addEventListener('click',function(e){if(e.target.closest('.del')){e.target.closest('.speaker').remove();renumber();scheduleSave();}});
  speakerList.addEventListener('change',function(e){if(e.target.classList&&e.target.classList.contains('sp-hasdeck'))e.target.closest('.speaker').querySelector('.sp-deckwrap').hidden=!e.target.checked;});
  function renumber(){[].forEach.call(speakerList.querySelectorAll('.speaker .sp-i'),function(n,i){n.textContent=i+1;});}
  $('addSpeaker').addEventListener('click',function(){addSpeaker();renumber();applyLang();scheduleSave();});

  /* ---------- Schedule ---------- */
  var rowList=$('rowList');
  function addRow(){var el=document.createElement('div');el.className='item row';
    el.innerHTML='<div class="item-head"><span class="tag" data-i18n="rw_tag">סעיף</span><button type="button" class="del">✕</button></div>'+
      '<div class="grid three"><div class="field"><label class="lbl" data-i18n="rw_time">שעה</label><input class="rw-time" type="time"></div>'+
      '<div class="field"><label class="lbl" data-i18n="rw_act">פעילות</label><input class="rw-act" data-ph="ph_rwAct" placeholder=""></div>'+
      '<div class="field"><label class="lbl" data-i18n="rw_who">אחראי / דובר</label><input class="rw-who" data-ph="ph_rwWho" placeholder=""></div></div>';
    rowList.appendChild(el);return el;}
  rowList.addEventListener('click',function(e){if(e.target.closest('.del')){e.target.closest('.row').remove();scheduleSave();}});
  $('addRow').addEventListener('click',function(){addRow();applyLang();scheduleSave();});

  /* ---------- Draft save/restore (no files) ---------- */
  var KEY='arnonEventDraft_v3',saveT;
  function controls(){return [].slice.call(form.querySelectorAll('input,select,textarea'));}
  function scheduleSave(){clearTimeout(saveT);saveT=setTimeout(save,400);}
  function save(){try{var data=controls().map(function(c){return (c.type==='checkbox'||c.type==='radio')?(c.checked?1:0):(c.type==='file'?'':c.value);});localStorage.setItem(KEY,JSON.stringify({sp:speakerList.children.length,rw:rowList.children.length,d:data}));}catch(e){}}
  function restore(){var raw;try{raw=localStorage.getItem(KEY);}catch(e){return;}if(!raw)return;var s;try{s=JSON.parse(raw);}catch(e){return;}
    try{while(speakerList.children.length<s.sp)addSpeaker();while(rowList.children.length<s.rw)addRow();renumber();
      var cs=controls();if(cs.length!==s.d.length)return;cs.forEach(function(c,i){var v=s.d[i];if(c.type==='checkbox'||c.type==='radio')c.checked=!!v;else if(c.type!=='file')c.value=v;});
      [].forEach.call(speakerList.querySelectorAll('.speaker'),function(sp){var cb=sp.querySelector('.sp-hasdeck');if(cb)sp.querySelector('.sp-deckwrap').hidden=!cb.checked;});syncReveals();}catch(e){}}

  /* ---------- helpers ---------- */
  function v(id){var el=$(id);return el?(el.value||'').trim():'';}
  function chk(id){var el=$(id);return !!(el&&el.checked);}
  function numv(id){var x=v(id);return x===''?null:parseInt(x,10);}
  function selv(id){var el=$(id);return (el&&el.value)?el.value:null;}
  function multiv(name){return [].slice.call(form.querySelectorAll('input[name="'+name+'"]:checked')).map(function(c){return c.value;});}
  function tl(k){return t(k);} // translate key for display

  /* ---------- Summary (for copy) ---------- */
  function fileNames(id){var el=$(id);return (el&&el.files&&el.files.length)?[].map.call(el.files,function(f){return f.name;}).join(', '):'';}
  function line(l,val){return val?'  '+l+': '+val+'\n':'';}
  function buildSummary(){var L=[];L.push('═══════════════════════════════');L.push('  '+t('sm_title'));L.push('═══════════════════════════════\n');
    L.push('■ '+t('s1'));L.push(line(t('f_evName'),v('evName'))+line(t('sm_org'),v('orgName'))+line(t('sm_type'),selv('evType')?t(selv('evType')):'')+line(t('sm_contact'),v('contactName'))+line(t('sm_phone'),v('contactPhone'))+line(t('sm_email'),v('contactMail'))+line(t('sm_date'),v('evDate'))+line(t('sm_arrive'),v('tArrive'))+line(t('sm_start'),v('tStart'))+line(t('sm_end'),v('tEnd'))+line(t('sm_guests'),v('guests')));
    var spaces=[];if(chk('useHall'))spaces.push(t('pill_hall'));if(chk('useLobby'))spaces.push(t('pill_lobby'));
    L.push('■ '+t('s2'));L.push(line(t('sm_spacesLabel'),spaces.join(' · '))+line(t('sm_seating'),selv('seating')?t(selv('seating')):''));
    var sps=speakerList.querySelectorAll('.speaker');if(sps.length){L.push('■ '+t('sm_speakers')+' ('+sps.length+')');
      [].forEach.call(sps,function(sp,idx){var g=function(c){var e=sp.querySelector(c);return e?(e.value||'').trim():'';};var sl=function(c){var e=sp.querySelector(c);return(e&&e.value)?t(e.value):'';};
        var fi=sp.querySelector('.sp-deck');var deck=(fi&&fi.files&&fi.files.length)?fi.files[0].name:'';var hd=sp.querySelector('.sp-hasdeck').checked;
        L.push('  ['+(idx+1)+'] '+(g('.sp-name')||t('sm_noName'))+(g('.sp-role')?' — '+g('.sp-role'):''));var det=[];
        if(g('.sp-topic'))det.push(t('sm_topic')+': '+g('.sp-topic'));if(g('.sp-time'))det.push(t('sm_time')+': '+g('.sp-time'));if(g('.sp-dur'))det.push(t('sm_dur')+': '+g('.sp-dur')+' '+t('sm_min'));
        if(sl('.sp-mic'))det.push(t('sm_mic')+': '+sl('.sp-mic'));if(sl('.sp-zoom'))det.push(sl('.sp-zoom'));det.push(t('sm_deck')+': '+(hd?(t('sm_yes')+(deck?' ('+deck+')':'')):t('sm_no')));
        if(g('.sp-note'))det.push(t('sm_note')+': '+g('.sp-note'));L.push('      '+det.join(' · '));});L.push('');}
    L.push('■ '+t('s4'));
    if($('modePer').checked){L.push('  '+t('sm_mode')+': '+t('mode_per'));if(v('welcomeText'))L.push('  '+t('sm_welcome')+': '+v('welcomeText'));
      [].forEach.call($('screensGrid').children,function(sc){var name=t(sc.getAttribute('data-screen-key'))+' ('+sc.getAttribute('data-dim')+')';var type=t(sc.querySelector('.sc-type').value);var note=(sc.querySelector('.sc-note').value||'').trim();var fi=sc.querySelector('input[type=file]');var fn=(fi.files&&fi.files.length)?fi.files[0].name:'';var p=[type];if(fn)p.push(t('sm_file')+': '+fn);if(note)p.push(note);L.push('  • '+name+' → '+p.join(' · '));});
    }else{L.push('  '+t('sm_mode')+': '+t('mode_uni'));if(v('welcomeText'))L.push('  '+t('sm_welcome')+': '+v('welcomeText'));
      var ul=fileNames('uLogo'),ud=fileNames('uDeck'),uv=fileNames('uLoop'),up=fileNames('uPortrait');
      if(ul)L.push('  '+t('sm_logo')+': '+ul);if(ud)L.push('  '+t('sm_mainDeck')+': '+ud);if(uv)L.push('  '+t('sm_video')+': '+uv);
      L.push('  '+t('sm_portrait')+' (823×1080): '+(up||t('sm_noFile'))+(v('uPortraitNote')?' · '+v('uPortraitNote'):''));if(v('uNote'))L.push('  '+t('sm_mediaNotes')+': '+v('uNote'));}
    L.push('');
    L.push('■ '+t('s5'));L.push(line(t('sm_handheld'),v('micHand'))+line(t('sm_lav'),v('micLav'))+line(t('sm_podium'),selv('podium')?t(selv('podium')):'')+'  '+t('sm_clicker')+': '+(chk('clicker')?t('sm_yes'):t('sm_no'))+'\n'+(chk('confMon')?'  '+t('sm_conf')+': '+t('sm_yes')+'\n':''));
    if(chk('music')){L.push('  '+t('sm_music')+': '+t('sm_yes'));var mw=multiv('musicWhen').map(t);if(mw.length)L.push('    '+t('sm_when')+': '+mw.join(', '));if(v('musicStyle'))L.push('    '+t('sm_style')+': '+v('musicStyle'));if(v('musicLink'))L.push('    '+t('sm_playlist')+': '+v('musicLink'));var mf=fileNames('musicFile');if(mf)L.push('    '+t('sm_files')+': '+mf);}else L.push('  '+t('sm_music')+': '+t('sm_no'));
    if(v('audioNote'))L.push('  '+t('sm_audioNotes')+': '+v('audioNote'));L.push('');
    L.push('■ '+t('s6'));if(chk('zoom')){L.push('  '+t('sm_zoomReq')+': '+t('sm_yes'));L.push(line(t('sm_zoomHost'),selv('zoomHost')?t(selv('zoomHost')):'')+line(t('sm_remote'),v('zoomRemote'))+line(t('sm_link'),v('zoomLink')));var zr=multiv('zoomReq').map(t);if(zr.length)L.push('  '+t('sm_reqs')+': '+zr.join(', '));if(v('zoomNote'))L.push('  '+t('sm_zoomNotes')+': '+v('zoomNote'));}else L.push('  '+t('sm_zoomReq')+': '+t('sm_no'));L.push('');
    var rows=rowList.querySelectorAll('.row');if(rows.length){L.push('■ '+t('s7'));[].forEach.call(rows,function(r){var tm=(r.querySelector('.rw-time').value||'').trim();var a=(r.querySelector('.rw-act').value||'').trim();var w=(r.querySelector('.rw-who').value||'').trim();L.push('  '+(tm||'--:--')+'  '+a+(w?'  ['+w+']':''));});L.push('');}
    if(v('freeNotes')){L.push('■ '+t('s8'));L.push('  '+v('freeNotes').replace(/\n/g,'\n  '));L.push('');}
    L.push('───────────────────────────────');L.push(t('sm_generated')+' · '+new Date().toLocaleDateString(cur==='he'?'he-IL':'en-GB'));return L.join('\n');}

  /* ---------- Submit to Supabase ---------- */
  function uuid(){ if(window.crypto&&crypto.randomUUID)return crypto.randomUUID(); var b=(window.crypto&&crypto.getRandomValues)?crypto.getRandomValues(new Uint8Array(16)):null; if(!b){b=[];for(var i=0;i<16;i++)b[i]=Math.floor(Math.random()*256);} b[6]=(b[6]&0x0f)|0x40; b[8]=(b[8]&0x3f)|0x80; function x(n){return (n+0x100).toString(16).slice(1);} return x(b[0])+x(b[1])+x(b[2])+x(b[3])+'-'+x(b[4])+x(b[5])+'-'+x(b[6])+x(b[7])+'-'+x(b[8])+x(b[9])+'-'+x(b[10])+x(b[11])+x(b[12])+x(b[13])+x(b[14])+x(b[15]); }
  function buildPayload(){return {
    lang:cur, event_name:v('evName'), org_name:v('orgName')||null, event_type:selv('evType'),
    contact_name:v('contactName')||null, contact_phone:v('contactPhone')||null, contact_email:v('contactMail')||null,
    event_date:v('evDate')||null, time_arrive:v('tArrive')||null, time_start:v('tStart')||null, time_end:v('tEnd')||null,
    guests:numv('guests'), use_hall:chk('useHall'), use_lobby:chk('useLobby'), seating:selv('seating'),
    media_mode:$('modePer').checked?'per':'unified', welcome_text:v('welcomeText')||null,
    unified_portrait_note:v('uPortraitNote')||null, unified_media_notes:v('uNote')||null,
    mic_hand:numv('micHand'), mic_lav:numv('micLav'), podium:selv('podium'),
    clicker:chk('clicker'), confidence_monitor:chk('confMon'),
    music:chk('music'), music_when:multiv('musicWhen'), music_style:v('musicStyle')||null, music_link:v('musicLink')||null, audio_notes:v('audioNote')||null,
    zoom:chk('zoom'), zoom_host:selv('zoomHost'), zoom_remote:numv('zoomRemote'), zoom_link:v('zoomLink')||null, zoom_reqs:multiv('zoomReq'), zoom_notes:v('zoomNote')||null,
    free_notes:v('freeNotes')||null
  };}

  function safeName(n){return (n||'file').replace(/[^\w.\-]+/g,'_').slice(-80);}

  function putWithProgress(url,file,onprog){
    return new Promise(function(resolve,reject){
      var xhr=new XMLHttpRequest();
      xhr.open('PUT',url,true);
      if(file.type) xhr.setRequestHeader('Content-Type',file.type);
      xhr.upload.onprogress=function(e){ if(e.lengthComputable&&onprog) onprog(e.loaded,e.total); };
      xhr.onload=function(){ (xhr.status>=200&&xhr.status<300)?resolve():reject(new Error('B2 HTTP '+xhr.status)); };
      xhr.onerror=function(){ reject(new Error('B2 network error')); };
      xhr.send(file);
    });
  }
  async function uploadToB2(eventId,file,onprog){
    var pres=await sb.functions.invoke('b2-presign',{body:{action:'upload',eventId:eventId,filename:file.name,contentType:file.type||''}});
    if(pres.error || !pres.data || !pres.data.url){ throw new Error(t('err_b2cfg')); }
    await putWithProgress(pres.data.url,file,onprog);
    return pres.data.key;
  }
  async function uploadOne(eventId,file,kind,screen,speakerId,onprog){
    // all files go to Backblaze B2
    var key=await uploadToB2(eventId,file,onprog);
    var insb=await sb.from('event_files').insert({event_id:eventId,speaker_id:speakerId||null,kind:kind,screen_id:screen||null,storage:'b2',storage_path:key,filename:file.name,size:file.size,mime:file.type||null});
    if(insb.error) throw insb.error;
    return key;
  }

  function setSubmitting(on,msg){ $('submitOverlay').hidden=!on; document.body.style.overflow=on?'hidden':''; if(msg)$('subTitle').textContent=msg; if(!on){$('subProg').hidden=true;$('subMsg').textContent='';} $('submitBtn').disabled=on; }
  function setProgress(done,total){ if(total<=0){$('subProg').hidden=true;return;} $('subProg').hidden=false; $('subBar').style.width=Math.round(done/total*100)+'%'; $('subMsg').textContent=t('sub_uploading')+' '+done+'/'+total+' '+t('sub_files'); }

  form.addEventListener('submit',async function(e){
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();var inv=form.querySelector(':invalid');if(inv)inv.scrollIntoView({behavior:'smooth',block:'center'});return;}
    setSubmitting(true,t('sub_saving'));
    try{
      var eventId=uuid();
      var payload=buildPayload(); payload.id=eventId;
      var ins=await sb.from('events').insert(payload);
      if(ins.error) throw ins.error;

      // speakers one-by-one to map decks
      var blocks=[].slice.call(speakerList.querySelectorAll('.speaker'));
      var deckTasks=[]; var linkRows=[];
      for(var i=0;i<blocks.length;i++){
        var sp=blocks[i];
        var g=function(c){var el=sp.querySelector(c);return el?(el.value||'').trim():null;};
        var row={event_id:eventId,position:i+1,name:g('.sp-name'),role:g('.sp-role'),topic:g('.sp-topic'),time:g('.sp-time'),duration:(function(){var d=g('.sp-dur');return d?parseInt(d,10):null;})(),mic:sp.querySelector('.sp-mic').value,attendance:sp.querySelector('.sp-zoom').value,has_deck:sp.querySelector('.sp-hasdeck').checked,note:g('.sp-note')};
        // skip entirely empty speaker blocks
        if(!row.name&&!row.role&&!row.topic&&!row.time&&!row.duration&&!row.note&&!row.has_deck) continue;
        var speakerId=uuid(); row.id=speakerId;
        var sr=await sb.from('event_speakers').insert(row);
        if(sr.error) throw sr.error;
        var dfi=sp.querySelector('.sp-deck');
        if(row.has_deck&&dfi&&dfi.files&&dfi.files[0]) deckTasks.push({file:dfi.files[0],kind:'deck',screen:null,speakerId:speakerId});
        var splink=sp.querySelector('.sp-decklink'); var spl=splink&&(splink.value||'').trim();
        if(row.has_deck&&spl) linkRows.push({event_id:eventId,speaker_id:speakerId,kind:'deck',screen_id:null,link_url:spl,filename:spl});
      }

      // schedule
      var srows=[].slice.call(rowList.querySelectorAll('.row')).map(function(r,i){return {event_id:eventId,position:i+1,time:(r.querySelector('.rw-time').value||'').trim()||null,activity:(r.querySelector('.rw-act').value||'').trim()||null,owner:(r.querySelector('.rw-who').value||'').trim()||null};}).filter(function(r){return r.time||r.activity||r.owner;});
      if(srows.length){var sins=await sb.from('schedule_items').insert(srows);if(sins.error)throw sins.error;}

      // files
      var tasks=deckTasks.slice();
      function addFiles(input,kind,screen){ if(!input||!input.files)return; for(var j=0;j<input.files.length;j++) tasks.push({file:input.files[j],kind:kind,screen:screen||null,speakerId:null}); }
      if($('modePer').checked){ SCREENS.forEach(function(s){ addFiles($('file_'+s.id),'screen',s.id); }); }
      else { addFiles($('uLogo'),'logo',null); addFiles($('uDeck'),'main_deck',null); addFiles($('uLoop'),'loop',null); addFiles($('uPortrait'),'portrait',null); }
      addFiles($('musicFile'),'music',null);

      // external links (for files too large to upload)
      function addLink(id,kind,screen){ var el=$(id); var u=el&&(el.value||'').trim(); if(u) linkRows.push({event_id:eventId,speaker_id:null,kind:kind,screen_id:screen||null,link_url:u,filename:u}); }
      if($('modePer').checked){ SCREENS.forEach(function(s){ var sc=document.querySelector('.screen[data-screen-id="'+s.id+'"] .sc-link'); var u=sc&&(sc.value||'').trim(); if(u) linkRows.push({event_id:eventId,speaker_id:null,kind:'screen',screen_id:s.id,link_url:u,filename:u}); }); }
      else { addLink('uLogo_link','logo',null); addLink('uDeck_link','main_deck',null); addLink('uLoop_link','loop',null); addLink('uPortrait_link','portrait',null); }
      addLink('musicFile_link','music',null);

      setProgress(0,tasks.length);
      var hall1Up=null;
      for(var k=0;k<tasks.length;k++){
        var cur=k;
        var upKey=await uploadOne(eventId,tasks[k].file,tasks[k].kind,tasks[k].screen,tasks[k].speakerId,function(loaded,total){
          $('subMsg').textContent=t('sub_uploading')+' '+(cur+1)+'/'+tasks.length+' '+t('sub_files')+' · '+Math.round(loaded/total*100)+'%';
        });
        if(tasks[k].kind==='screen'&&tasks[k].screen==='hall1') hall1Up={key:upKey,file:tasks[k].file};
        setProgress(k+1,tasks.length);
      }

      // mirror hall screens 1 & 4 (same content)
      if($('modePer').checked && $('mirror14').checked){
        if(hall1Up){ var mi=await sb.from('event_files').insert({event_id:eventId,kind:'screen',screen_id:'hall4',storage:'b2',storage_path:hall1Up.key,filename:hall1Up.file.name,size:hall1Up.file.size,mime:hall1Up.file.type||null}); if(mi.error) throw mi.error; }
        var h1l=document.querySelector('.screen[data-screen-id="hall1"] .sc-link'); var h1lv=h1l&&(h1l.value||'').trim();
        if(h1lv) linkRows.push({event_id:eventId,speaker_id:null,kind:'screen',screen_id:'hall4',link_url:h1lv,filename:h1lv});
      }

      if(linkRows.length){ var lri=await sb.from('event_files').insert(linkRows); if(lri.error) throw lri.error; }

      // notify the team (fire-and-forget; never blocks the submission)
      try{ sb.functions.invoke('notify-new-event',{body:{id:eventId}}); }catch(_){}

      setSubmitting(false);
      try{localStorage.removeItem(KEY);}catch(_){}
      $('refId').textContent=String(eventId).slice(0,8).toUpperCase();
      $('successOverlay').hidden=false; document.body.style.overflow='hidden';
    }catch(err){
      setSubmitting(false);
      console.error(err);
      toast(t('err_submit')+((err&&err.message)?err.message:err));
    }
  });

  /* ---------- Summary overlay ---------- */
  function openSummary(){$('summaryText').value=buildSummary();$('overlay').hidden=false;document.body.style.overflow='hidden';$('summaryText').scrollTop=0;}
  function closeSummary(){$('overlay').hidden=true;document.body.style.overflow='';}
  $('closeSheet').addEventListener('click',closeSummary);
  $('closeSheet2').addEventListener('click',closeSummary);
  $('overlay').addEventListener('click',function(e){if(e.target===$('overlay'))closeSummary();});
  function copyText(text){function fb(){var ta=$('summaryText');ta.removeAttribute('readonly');ta.focus();ta.select();try{document.execCommand('copy');toast(t('toast_copied'));}catch(_){toast(t('toast_copyManual'));}ta.setAttribute('readonly','');}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){toast(t('toast_copied'));},fb);else fb();}
  $('copyBtn').addEventListener('click',function(){copyText($('summaryText').value);});
  $('copyFromSuccess').addEventListener('click',function(){$('summaryText').value=buildSummary();copyText($('summaryText').value);});

  /* ---------- Success actions ---------- */
  $('newSubmission').addEventListener('click',function(){
    $('successOverlay').hidden=true;document.body.style.overflow='';
    form.reset();try{localStorage.removeItem(KEY);}catch(e){}
    speakerList.innerHTML='';rowList.innerHTML='';spCount=0;
    [].forEach.call(form.querySelectorAll('.names'),function(n){n.textContent='';});
    addSpeaker();renumber();addRow();applyLang();syncReveals();
    window.scrollTo({top:0,behavior:'smooth'});
  });

  /* ---------- Reset ---------- */
  $('resetBtn').addEventListener('click',function(){form.reset();try{localStorage.removeItem(KEY);}catch(e){}speakerList.innerHTML='';rowList.innerHTML='';spCount=0;[].forEach.call(form.querySelectorAll('.names'),function(n){n.textContent='';});addSpeaker();renumber();addRow();applyLang();syncReveals();toast(t('toast_reset'));window.scrollTo({top:0,behavior:'smooth'});});

  /* ---------- Init ---------- */
  restore();
  if(!speakerList.children.length){addSpeaker();renumber();}
  if(!rowList.children.length){addRow();}
  applyLang();syncReveals();
})();
