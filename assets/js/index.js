 var theme = document.getElementById('theme-toggle-button');
 var dark= document.getElementById('dark');
 var settingSidebar=document.getElementById('settings-sidebar');
 var settingSToggle= document.getElementById('settings-toggle');
 var closeSettings=document.getElementById('close-settings');
 var pinkOrange=document.getElementById('pink-orange');
 var purpleBlue=document.getElementById('purple-blue');
 var greenEmerald=document.getElementById('green-emerald');
var blueCyan=document.getElementById('blue-cyan');
var redRose=document.getElementById('red-rose');
var orange=document.getElementById('orange'); 
var Alexandria=document.querySelector('.Alexandria');
var Tajawal=document.querySelector('.Tajawal');
var Cairo=document.querySelector('.Cairo');
var resetSettings=document.getElementById('reset-settings');
var webBtn=document.querySelector('.web-btn');
var allBtn=document.querySelector('.all-btn');
var allCards= Array.from(document.querySelectorAll('.all-cards'));
var appBtn=document.querySelector('.app-btn');
var designBtn=document.querySelector('.designBtn');
var ecommerceBtn=document.querySelector('.ecommerceBtn');
var testimonialsCarousel=document.getElementById('testimonials-carousel');
var nextTestimonial=document.getElementById('next-testimonial');
var prevTestimonial=document.getElementById('prev-testimonial');
var zero=0;
var firstBtn=document.getElementById('first-btn');
var secondBtn=document.getElementById('second-btn');
var therdBtn=document.getElementById('therd-btn');
var fourthBtn=document.getElementById('fourthBtn');
var scrollToTop=document.getElementById('scroll-to-top');
var hero=document.getElementById('hero-section')
var activeClasses = [
  'active',
  'bg-linear-to-r',
  'from-primary',
  'to-secondary',
  'text-white',
  'shadow-lg',
  'shadow-primary/50'
];

var normalClasses = [
  'bg-white',
  'dark:bg-slate-800',
  'text-slate-600',
  'dark:text-slate-300',
  'border',
  'border-slate-300',
  'dark:border-slate-700'
];




//  !!light an dark mood
 theme.addEventListener('click',function(){
  dark.classList.toggle('dark')
    if (dark.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
 });
 window.addEventListener('load', function() {
  if (localStorage.getItem('theme') === 'dark') {
    dark.classList.add('dark');
  } else {
    dark.classList.remove('dark');
  }
});
//  !! 
 settingSToggle.addEventListener('click' , function(){
   settingSidebar.classList.remove('translate-x-full')
   settingSToggle.classList.add('right-320') 
    settingSToggle.classList.remove('right-0')
 });
 closeSettings.addEventListener('click' ,function(){
   settingSidebar.classList.add('translate-x-full') 
   settingSToggle.classList.add('right-0')
    settingSToggle.classList.remove('right-320') 
 })
 document.body.addEventListener('click' , function(e){
  if(e.target.id != 'settings-toggle'
     && !e.target.classList.contains('dont-close')
  ){
    settingSidebar.classList.add('translate-x-full') 
   settingSToggle.classList.add('right-0')
    settingSToggle.classList.remove('right-320') 
  }
 })

//  !!color change
window.addEventListener('load', function() {
  var savedColors = localStorage.getItem('color');
  if (savedColors) {
    dark.style.cssText = savedColors; 
  }
});
purpleBlue.addEventListener('click', function(){
  dark.style.cssText=`
  --color-primary: #6366f1; --color-secondary: #8b5cf6; --color-accent: #a855f7; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    localStorage.setItem('color', dark.style.cssText);
})
pinkOrange.addEventListener('click' , function(){
  dark.style.cssText=`
  --color-primary: #ec4899; --color-secondary: #f97316; --color-accent: #fb923c; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    localStorage.setItem('color', dark.style.cssText);
})
greenEmerald.addEventListener('click' , function(){
dark.style.cssText=`
--color-primary: #10b981; --color-secondary: #059669; --color-accent: #34d399; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
`
  localStorage.setItem('color', dark.style.cssText);
})
blueCyan.addEventListener('click' , function(){
  dark.style.cssText=`
  --color-primary: #3b82f6; --color-secondary: #06b6d4; --color-accent: #22d3ee; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    localStorage.setItem('color', dark.style.cssText);
})
redRose.addEventListener('click' , function(){
  dark.style.cssText=`
  --color-primary: #ef4444; --color-secondary: #f43f5e; --color-accent: #fb7185; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    localStorage.setItem('color', dark.style.cssText);
})
orange.addEventListener('click',function(){
  dark.style.cssText=`
  --color-primary: #f59e0b; --color-secondary: #ea580c; --color-accent: #fbbf24; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    localStorage.setItem('color', dark.style.cssText);
})


// !!change font
Alexandria.addEventListener('click' , function(){
  document.body.classList.add('font-alexandria')
  document.body.classList.remove('font-tajawal')
  document.body.classList.remove('font-cairo')
    localStorage.setItem('font', 'font-alexandria');
})
Tajawal.addEventListener('click', function(){
  document.body.classList.add('font-tajawal')
    document.body.classList.remove('font-alexandria')
  document.body.classList.remove('font-cairo')
    localStorage.setItem('font', 'font-tajawal');
})
Cairo.addEventListener('click',function(){
  document.body.classList.add('font-cairo')
  document.body.classList.remove('font-alexandria')
  document.body.classList.remove('font-tajawal')
   localStorage.setItem('font', 'font-cairo');
})
window.addEventListener('load', function() {
  var savedFont = localStorage.getItem('font');
  if (savedFont) {
    document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
    document.body.classList.add(savedFont);
  }
});
// !!resetSettings btn
resetSettings.addEventListener('click',function(){
   dark.style.cssText=`
  --color-primary: #6366f1; --color-secondary: #8b5cf6; --color-accent: #a855f7; --vsc-domain: &quot;portfolio-route.vercel.app&quot;;
  `
    document.body.classList.add('font-tajawal')
    document.body.classList.remove('font-alexandria')
  document.body.classList.remove('font-cairo')
    localStorage.setItem('font', 'font-tajawal');
    localStorage.setItem('color', dark.style.cssText);

})
// !!
function setButtonState(btn, state) {
  var i;

  if (state === 'active') {
    for (i = 0; i < normalClasses.length; i++) {
      btn.classList.remove(normalClasses[i]);
    }
    for (i = 0; i < activeClasses.length; i++) {
      btn.classList.add(activeClasses[i]);
    }
  }

  if (state === 'normal') {
    for (i = 0; i < activeClasses.length; i++) {
      btn.classList.remove(activeClasses[i]);
    }
    for (i = 0; i < normalClasses.length; i++) {
      btn.classList.add(normalClasses[i]);
    }
  }
}
webBtn.addEventListener('click', function () {
    setButtonState(webBtn, 'active');
   setButtonState(allBtn, 'normal');
   setButtonState(appBtn, 'normal');
   setButtonState(designBtn, 'normal');
    setButtonState(ecommerceBtn, 'normal');
 for(var i=0;i<allCards.length;i++){
 if(allCards[i].classList.contains('web')){
  allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;
  `
 }else{
  allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;
  `
 }
 }
});
allBtn.addEventListener('click' ,function(){
  setButtonState(allBtn, 'active');
  setButtonState(webBtn, 'normal');
   setButtonState(appBtn, 'normal');
   setButtonState(designBtn, 'normal');
    setButtonState(ecommerceBtn, 'normal');
 for(var i=0;i<allCards.length;i++){
 if(allCards[i].classList.contains('all-cards')){
  allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;
  `
 }else{
  allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;
  `
 }
 }
})
appBtn.addEventListener('click' ,function(){
   setButtonState(appBtn, 'active');
   setButtonState(allBtn, 'normal');
  setButtonState(webBtn, 'normal');
  setButtonState(designBtn, 'normal');
   setButtonState(ecommerceBtn, 'normal');
  for(var i =0;i<allCards.length;i++){
    if(allCards[i].classList.contains('app')){
       allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;
  `
    }else{
      allCards[i].style.cssText=`
       transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;
      `
    }
  }
})
designBtn.addEventListener('click' , function(){
    setButtonState(designBtn, 'active');
    setButtonState(appBtn, 'normal');
   setButtonState(allBtn, 'normal');
  setButtonState(webBtn, 'normal');
   setButtonState(ecommerceBtn, 'normal');
  for(var i=0;i<allCards.length;i++){
    if(allCards[i].classList.contains('design')){
        allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;
  `
    }else{
      allCards[i].style.cssText=`
       transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;
      `
    }
    }
  })
ecommerceBtn.addEventListener('click',function(){
    setButtonState(ecommerceBtn, 'active');
    setButtonState(designBtn, 'normal');
    setButtonState(appBtn, 'normal');
   setButtonState(allBtn, 'normal');
  setButtonState(webBtn, 'normal');
  for(var i=0;i<allCards.length;i++){
     if(allCards[i].classList.contains('ecommerce')){
        allCards[i].style.cssText=`
  transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;
  `
    }else{
      allCards[i].style.cssText=`
       transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;
      `
    }
  }
})
// !!courser
nextTestimonial.addEventListener('click',function(){
   zero += 33;
  if(zero<100){
  testimonialsCarousel.style.transform = `translateX(${zero}%)`;
  if(zero==0){
     setcourserbtn(firstBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else if(zero==33){
     setcourserbtn(secondBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else if(zero==66){
       setcourserbtn(therdBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else{
      setcourserbtn(fourthBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  }
  }else{
    testimonialsCarousel.style.transform = `translateX(0%)`;
    zero=0
      setcourserbtn(firstBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }

})
prevTestimonial.addEventListener('click',function(){
 zero -= 33;
 if(zero>-1){
   testimonialsCarousel.style.transform = `translateX(${zero}%)`;
    if(zero==0){
     setcourserbtn(firstBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else if(zero==33){
     setcourserbtn(secondBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else if(zero==66){
       setcourserbtn(therdBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
  }else{
      setcourserbtn(fourthBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  }
 }else{
   testimonialsCarousel.style.transform = `translateX(99%)`;
    zero=99
     setcourserbtn(fourthBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
 }
})

function setcourserbtn(btn, state) {
  if (state === 'active') {
    btn.classList.add('active', 'bg-accent', 'scale-125');
    btn.classList.remove('bg-slate-400', 'dark:bg-slate-600');
  } else {
    btn.classList.remove('active', 'bg-accent', 'scale-125');
    btn.classList.add('bg-slate-400', 'dark:bg-slate-600');
  }
}

firstBtn.addEventListener('click',function(){
  setcourserbtn(firstBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
   testimonialsCarousel.style.transform = `translateX(0%)`;
   zero=0
})
secondBtn.addEventListener('click',function(){
    setcourserbtn(secondBtn,'active');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
 testimonialsCarousel.style.transform = `translateX(33%)`;
   zero=33
})
therdBtn.addEventListener('click',function(){
    setcourserbtn(therdBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(firstBtn,'normal');
  setcourserbtn(fourthBtn,'normal');
   testimonialsCarousel.style.transform = `translateX(66%)`;
   zero=66
})
fourthBtn.addEventListener('click',function(){
    setcourserbtn(fourthBtn,'active');
  setcourserbtn(secondBtn,'normal');
  setcourserbtn(therdBtn,'normal');
  setcourserbtn(firstBtn,'normal');
   testimonialsCarousel.style.transform = `translateX(99%)`;
   zero=99
})



