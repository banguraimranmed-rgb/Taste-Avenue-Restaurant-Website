
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('show');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('show');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
 const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.menu-item[data-category]');
const empty = document.querySelector('.empty-state');

filters.forEach(button => {
    button.addEventListener('click', () => {

        filters.forEach(filter => filter.classList.remove('active'));
        button.classList.add('active');

        const selectedCategory = button.dataset.filter;
        let visibleCount = 0;

        items.forEach(item => {
            const shouldShow =
                selectedCategory === 'all' ||
                item.dataset.category === selectedCategory;

            item.style.display = shouldShow ? 'flex' : 'none';

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (empty) {
            empty.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    });
});
 const today=new Date().toISOString().slice(0,10);document.querySelectorAll('input[type=date]').forEach(el=>el.min=today);
 document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const row=btn.closest('.faq-item');row.classList.toggle('open');btn.setAttribute('aria-expanded',String(row.classList.contains('open')));}));
 function demoForm(id,msgId,key,success){const form=document.getElementById(id),msg=document.getElementById(msgId);if(!form||!msg)return;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const record=Object.fromEntries(new FormData(form).entries());record.createdAt=new Date().toISOString();try{const rows=JSON.parse(localStorage.getItem(key)||'[]');rows.push(record);localStorage.setItem(key,JSON.stringify(rows));msg.className='message success';msg.textContent=success;form.reset();}catch(err){msg.className='message error';msg.textContent='Unable to save this demo entry in this browser.';}});}
 demoForm('reservationForm','reservationMessage','tasteAvenueReservations','Thank you! Your sample reservation request has been saved in this browser demo. This is not a live restaurant booking.');
 demoForm('contactForm','contactMessage','tasteAvenueMessages','Thank you! Your sample message has been saved in this browser demo.');
});
