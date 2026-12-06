const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const coaches=[['AM','Anna Meyer','YOGA & BREATHWORK','Anna brings a gentle, inclusive approach to mindful movement.'],['LC','Lena Costa','MAT PILATES','Lena focuses on controlled movement, alignment and core stability.'],['JS','Jonas Stein','MOBILITY & RESTORE','Jonas guides relaxed sessions focused on mobility and recovery.']];let current=0;function show(step){current=(current+step+coaches.length)%coaches.length;['initials','coachName','specialty','bio'].forEach((id,i)=>document.getElementById(id).textContent=coaches[current][i]);}document.querySelector('#prev').addEventListener('click',()=>show(-1));document.querySelector('#next').addEventListener('click',()=>show(1));document.querySelectorAll('[data-plan]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#plan').value=a.dataset.plan;}));
const booking = document.querySelector('#booking');
const status = document.querySelector('#status');
const submitButton = booking.querySelector('button[type="submit"]');
booking.addEventListener('submit', async e => {
  e.preventDefault();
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
    status.dataset.state = 'success';
    status.textContent = '✓ Message sent successfully! Thank you for your enquiry.';
  } catch (error) {
    status.dataset.state = 'error';
    status.textContent = 'We could not confirm submission. Please check your connection before trying again.';
  } finally {
    submitButton.disabled = false;
  }
});

// Individual gallery detail dialogs.
const galleryDialog = document.querySelector('#gallery-dialog');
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
galleryDialog.addEventListener('close', () => galleryTrigger?.focus());
galleryDialog.addEventListener('click', e => {
  if (e.target === galleryDialog) {
    const r = galleryDialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) galleryDialog.close();
  }
});
