(function(){
var $=function(s){return document.querySelector(s)},reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// name
// Animated name with static HTML fallback
var n = $('#name');

if (n) {
    var nameText = n.textContent.trim() || 'SACHIN';

    // Clear existing fallback before generating animated letters
    n.textContent = '';

    nameText.split('').forEach(function(c, i) {
        var s = document.createElement('span');

        s.setAttribute('aria-hidden', 'true');

        s.innerHTML =
            '<i style="--n:' + i + '">' + c + '</i>';

        n.appendChild(s);
    });
}
// diagram
var labels=["Robotics","Vision","Embedded","Integration","Mechanics","Simulation"],svg=$('#dia'),NS="http://www.w3.org/2000/svg",h='<circle class="ring" cx="200" cy="200" r="176" fill="none" stroke="rgba(127,224,255,.2)" stroke-dasharray="2 9"/><circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.07)"/>',pts=[];
for(var i=0;i<6;i++){var a=-Math.PI/2+i*Math.PI/3;pts.push([200+150*Math.cos(a),200+150*Math.sin(a)])}
pts.forEach(function(p,i){h+='<g id="g'+i+'"><line class="ln" x1="200" y1="200" x2="'+p[0]+'" y2="'+p[1]+'"/><circle class="nd" cx="'+p[0]+'" cy="'+p[1]+'" r="6"/><text class="tx" x="'+(p[0]+(p[0]>205?14:p[0]<195?-14:0))+'" y="'+(p[1]+(p[1]<200?-14:p[1]>200?24:4))+'" text-anchor="'+(p[0]>205?'start':p[0]<195?'end':'middle')+'">'+labels[i]+'</text></g>'});
h+='<circle cx="200" cy="200" r="30" fill="#09111d" stroke="#4aa8ff" stroke-width="1.2"/><text x="200" y="204" text-anchor="middle" fill="#f5f7fb" font-size="11" font-family="Archivo,sans-serif" font-weight="600">System</text>';
svg.innerHTML=h;
var items=[].slice.call(document.querySelectorAll('#disc li'));
function act(i){items.forEach(function(l,k){l.classList.toggle('on',k==i);var g=$('#g'+k);g&&g.classList.toggle('on',k==i)})}
act(0);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)act(+e.target.dataset.i)})},{rootMargin:'-42% 0px -42% 0px'});items.forEach(function(l){io.observe(l);l.addEventListener('mouseenter',function(){act(+l.dataset.i)})})}
// parallax
var cut=$('#cut'),bgi=$('#bgi'),st=$('.story'),mx=0,tk=false;
function frame(){tk=false;var y=scrollY,hh=innerHeight;
if(y<hh*1.2){n.style.transform='translateY('+y*.28+'px)';cut.style.transform='translateX(calc(-50% + '+mx+'px)) translateY('+y*.07+'px)'}
var r=st.getBoundingClientRect();if(r.bottom>0&&r.top<hh){bgi.style.transform='translateY('+(-r.top*.14)+'px)'}}
function req(){if(!tk){tk=true;requestAnimationFrame(frame)}}
if(!reduce){addEventListener('scroll',req,{passive:true});addEventListener('mousemove',function(e){mx=(e.clientX/innerWidth-.5)*-22;req()});frame()}
})();
