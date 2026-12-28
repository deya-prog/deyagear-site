(function(){var d=document;
d.querySelectorAll('button[data-play]').forEach(function(b){var v=b.parentNode.querySelector('video');b.addEventListener('click',function(){b.style.visibility='hidden';v.play()});if(v)v.addEventListener('play',function(){b.style.visibility='hidden'})});
var s=[].slice.call(d.querySelectorAll('[data-slide]')),i=0;function go(n){i=(n+3)%3;s.forEach(function(e){e.style.visibility=(+e.dataset.slide===i)?'visible':'hidden'})}
d.querySelectorAll('[data-prev]').forEach(function(b){b.addEventListener('click',function(){go(i-1)})});
d.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){go(i+1)})});
var n=d.getElementById('subscribe');if(n){var c=n.querySelector('[data-shut]');if(c)c.addEventListener('click',function(){n.style.display='none'});d.querySelectorAll('[data-reopen]').forEach(function(a){a.addEventListener('click',function(){n.style.display='block'})})}
})();