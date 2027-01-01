const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
if(toggle&&nav){
 const closeMenu=(returnFocus=false)=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');toggle.querySelector('img').src='/icons/menu.svg';if(returnFocus)toggle.focus()};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{toggle.setAttribute('aria-expanded','true');nav.classList.add('open');toggle.querySelector('img').src='/icons/x.svg'}});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')closeMenu(true)});
 document.addEventListener('click',event=>{if(toggle.getAttribute('aria-expanded')==='true'&&!nav.contains(event.target)&&!toggle.contains(event.target))closeMenu()});
 nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});
 window.addEventListener('resize',()=>{if(window.innerWidth>1100)closeMenu()});
}
const form=document.querySelector('#contact-form');
if(form){const selected=new URLSearchParams(location.search).get('service');if(selected){const option=Array.from(form.elements.service.options).find(x=>x.value===selected);if(option)option.selected=true}form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const en=document.documentElement.lang==='en';const subject=(en?'Enquiry: ':'Demande : ')+(data.get('service')||(en?'General enquiry':'Demande générale'));const body=[`${en?'Name':'Nom'}: ${data.get('name')}`,`Organisation: ${data.get('organisation')}`,`${en?'Phone':'Téléphone'}: ${data.get('phone')}`,`Email: ${data.get('email')}`,`${en?'Service':'Expertise'}: ${data.get('service')}`,`\n${data.get('message')}`].join('\n');location.href='mailto:cd-info@optimaconsultingsarl.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)})}
document.querySelectorAll('nav a').forEach(a=>{if(a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.intro,.service,.values,.section-head,.detail-layout,.related,.contact-grid,.home-intro-main,.home-feature,.home-values-grid,.home-contact-inner,.catalog-item,.service-story,.service-next-grid').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal');observer.observe(el)}})}
