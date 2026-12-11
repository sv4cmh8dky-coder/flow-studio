const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const zone='Europe/Berlin';
function studioNow(){const parts=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const v={};parts.forEach(x=>{v[x.type]=x.value;});return {date:new Date(Date.UTC(+v.year,+v.month-1,+v.day)),minutes:+v.hour*60 + +v.minute};}
const addDays=(d,n)=>new Date(d.getTime()+n*86400000);
const dateText=d=>new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(d);
const iso=d=>d.toISOString().slice(0,10);

if(document.getElementById("prev")){const coaches=[['AM','Anna Meyer','YOGA & BREATHWORK','Anna brings a gentle, inclusive approach to mindful movement.'],['LC','Lena Costa','MAT PILATES','Lena focuses on controlled movement, alignment and core stability.'],['JS','Jonas Stein','MOBILITY & RESTORE','Jonas guides relaxed sessions focused on mobility and recovery.']];let current=0;function show(step){current=(current+step+coaches.length)%coaches.length;['initials','coachName','specialty','bio'].forEach((id,i)=>document.getElementById(id).textContent=coaches[current][i]);}document.querySelector('#prev').addEventListener('click',()=>show(-1));document.querySelector('#next').addEventListener('click',()=>show(1));}
if(document.getElementById("booking")){const booking = document.querySelector('#booking');
const status = document.querySelector('#status');
const submitButton = booking.querySelector('button[type="submit"]');
const email = booking.querySelector('#email');
const emailError = booking.querySelector('#email-error');
function validateEmail(show) {
  const valid = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.value.trim()) && !email.validity.typeMismatch;
  const message = valid ? '' : 'Please enter a valid email address (e.g. name@example.com).';
  email.setCustomValidity(message);
  if (show) { emailError.textContent = message; email.setAttribute('aria-invalid', String(!valid)); }
  return valid;
}
email.addEventListener('input', () => validateEmail(true));
email.addEventListener('blur', () => validateEmail(true));
email.addEventListener('invalid', () => validateEmail(true));
booking.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validateEmail(true)) { email.focus(); return; }
  if (submitButton.disabled) return;
  submitButton.disabled = true;
  status.dataset.state = 'pending';
  status.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch(booking.action, {
      method: 'POST', body: new FormData(booking),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) {
      status.dataset.state = 'error';
      status.textContent = 'Your enquiry could not be accepted. Please try again later.';
      return;
    }
    booking.reset();
    email.setCustomValidity(''); emailError.textContent = ''; email.removeAttribute('aria-invalid');
    status.dataset.state = 'success';
    status.textContent = '✓ Message sent successfully! Thank you for your enquiry.';
  } catch (error) {
    status.dataset.state = 'error';
    status.textContent = 'We could not confirm submission. Please check your connection before trying again.';
  } finally {
    submitButton.disabled = false;
  }
});

}
if(document.getElementById("gallery-dialog")){const galleryDialog = document.querySelector('#gallery-dialog');
let galleryTrigger = null;
document.querySelectorAll('.gallery-open').forEach(button => {
  button.addEventListener('click', () => {
    galleryTrigger = button;
    const image = button.querySelector('img');
    const detailImage = document.querySelector('#gallery-image');
    detailImage.src = image.src;
    detailImage.alt = image.alt;
    document.querySelector('#gallery-caption').textContent = button.dataset.title;
    document.querySelector('#gallery-description').textContent = button.dataset.description;
    galleryDialog.showModal();
    document.querySelector('#gallery-close').focus();
  });
});
document.querySelector('#gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('close', () => galleryTrigger && galleryTrigger.focus());
galleryDialog.addEventListener('click', e => {
  if (e.target === galleryDialog) {
    const r = galleryDialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) galleryDialog.close();
  }
});

}
if(document.getElementById("hours-day")){function hours(){const now=studioNow(), offset=+document.querySelector('#hours-day').value,d=addDays(now.date,offset),closed=d.getUTCDay()===0;const open=!closed&&((now.minutes>=420&&now.minutes<600)||(now.minutes>=1080&&now.minutes<1260));document.querySelector('#open-status').textContent=offset===0?(open?'Open now':'Closed now'):dateText(d);document.querySelector('#hours-display').textContent=dateText(d)+' · '+(closed?'Closed':'07:00–10:00 & 18:00–21:00');}
document.querySelector('#hours-day').addEventListener('change',hours);hours();setInterval(hours,60000);
}
if(document.getElementById("sessions")){const classTypes=[['Yoga Flow','Anna Meyer',60,'All levels'],['Mat Pilates','Lena Costa',50,'All levels'],['Restore & Stretch','Jonas Stein',45,'Beginner friendly']];
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const byId=id=>document.getElementById(id);
days.forEach((d,i)=>byId('day-filter').add(new Option(d,String(i))));classTypes.forEach(c=>{byId('class-filter').add(new Option(c[0],c[0]));byId('teacher-filter').add(new Option(c[1],c[1]));});
function sessionsForWeek(w){const now=studioNow(), monday=addDays(now.date,-((now.date.getUTCDay()+6)%7)+7*w);const result=[];days.forEach((day,i)=>[0,1].forEach((slot)=>{const date=addDays(monday,i),c=classTypes[(i+slot)%3],time=slot?'18:00':'08:00',minutes=slot?1080:480;result.push({day,i,date,c,time,minutes,past:date<now.date||(iso(date)===iso(now.date)&&minutes<=now.minutes),label:`${dateText(date)} · ${time} · ${c[0]} · ${c[1]}`});}));return result;}
function refreshChoices(){const select=byId('session-choice'),old=select.value;select.options.length=0;select.add(new Option('Choose a session',''));[...sessionsForWeek(0),...sessionsForWeek(1)].filter(s=>!s.past).forEach(s=>select.add(new Option(s.label,s.label)));if(Array.from(select.options).some(o=>o.value===old))select.value=old;}
function renderSchedule(){const rows=sessionsForWeek(+byId('week').value);byId('week-label').textContent=dateText(rows[0].date)+' – '+dateText(addDays(rows[0].date,6));const target=byId('sessions');target.textContent='';const filtered=rows.filter(s=>(byId('day-filter').value==='all'||+byId('day-filter').value===s.i)&&(byId('class-filter').value==='all'||byId('class-filter').value===s.c[0])&&(byId('teacher-filter').value==='all'||byId('teacher-filter').value===s.c[1]));if(!filtered.length)target.textContent='No matching sessions. Try another filter.';filtered.forEach(s=>{const row=document.createElement('div');row.className='session-row';const when=document.createElement('p');when.textContent=dateText(s.date)+' · '+s.time;const title=document.createElement('h3');title.textContent=s.c[0];const detail=document.createElement('p');detail.textContent=`${s.c[1]} · ${s.c[2]} min · ${s.c[3]}`;const button=document.createElement(s.past?'span':'a');button.textContent=s.past?'Session passed':'Request place';if(!s.past){button.className='button outline';button.href='#registration';button.addEventListener('click',()=>{refreshChoices();byId('session-choice').value=s.label;});}[when,title,detail,button].forEach(el=>row.appendChild(el));target.appendChild(row);});}
['week','day-filter','class-filter','teacher-filter'].forEach(id=>byId(id).addEventListener('change',renderSchedule));
refreshChoices();renderSchedule();
}

const interest = document.getElementById('plan');
if (interest) {
 const selected = new URLSearchParams(window.location.search).get('interest');
 if (Array.from(interest.options).some(option => option.value === selected)) interest.value = selected;
}
