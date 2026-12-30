(function(){
var d=document,C=window.NOYOB||{},h=d.querySelector('header'),b=d.querySelector('.mb');
addEventListener('scroll',function(){h.classList.toggle('on',scrollY>8)},{passive:true});
function menu(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';d.body.style.overflow=o?'hidden':''}
b.addEventListener('click',function(){menu(!h.classList.contains('open'))});
addEventListener('keydown',function(e){if(e.key=='Escape'&&h.classList.contains('open')){menu(false);b.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',function(){menu(false)});
/* Enquiry and careers forms. The address they send to is formEndpoint in config.js. */
d.querySelectorAll('form[data-subject]').forEach(function(f){
 var s=f.querySelector('.form-status'),go=f.querySelector('button');
 function say(t,c){s.textContent=t;s.className='full form-status '+(c||'')}
 function check(i){var m='';if(i.required&&!i.value.trim())m='Please fill in this field.';else if(i.type=='email'&&!/^\S+@[^\s@]+\.[^\s@]+$/.test(i.value.trim()))m='Enter an email address like name@example.com.';else if(i.type=='url'&&i.value&&!i.validity.valid)m='Enter a full link that starts with https://';
  var e=d.getElementById(i.id+'-e');if(e)e.textContent=m;if(m)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');return !m}
 var all=[].slice.call(f.querySelectorAll('input,textarea'));
 all.forEach(function(i){i.addEventListener('input',function(){if(i.hasAttribute('aria-invalid'))check(i)})});
 f.addEventListener('submit',function(e){e.preventDefault();var bad=all.filter(function(i){return !check(i)});if(bad.length){say('');bad[0].focus();return}
  if(!C.formEndpoint){say('This form is not connected yet. Please message us on WhatsApp.','bad');return}
  var fd=new FormData(f);fd.append('_subject',f.dataset.subject+' from '+f.elements.name.value.trim());go.disabled=true;say('Sending...');
  fetch(C.formEndpoint,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();say('Your message is sent. We will reply soon.','ok')}).catch(function(){say('The message did not send. Please try again, or message us on WhatsApp.','bad')}).then(function(){go.disabled=false})})
});
})();
