(function(){
var b=document.querySelector('.menu'),n=document.querySelector('.nav');
if(!b||!n)return;
function set(open){n.classList.toggle('open',open);b.setAttribute('aria-expanded',open)}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
var v=document.querySelector('.reel');
if(v&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){new IntersectionObserver(function(es){es[0].isIntersecting?v.play().catch(function(){}):v.pause()},{threshold:.4}).observe(v)}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
