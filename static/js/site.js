document.addEventListener('DOMContentLoaded', function(){
    if(typeof gsap !== 'undefined'){
        gsap.registerPlugin(ScrollTrigger);

        // Hero parallax
        gsap.to('.hero-image', {
            yPercent: -15,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        // Fade-up elements
        gsap.utils.toArray('.fade-up').forEach(function(el){
            gsap.fromTo(el, {y: 30, autoAlpha:0}, {
                y:0, autoAlpha:1, duration:1, ease:'power3.out',
                scrollTrigger: { trigger: el, start: 'top 85%' }
            });
        });

        // Smooth scroller for wide screens
        if(window.innerWidth > 900 && typeof ScrollSmoother !== 'undefined'){
            try{ ScrollSmoother.create({ wrapper: 'body', content: 'main', smooth: 1.2 }); }catch(e){}
        }

        // Counters
        gsap.utils.toArray('.counter').forEach(function(el){
            let target = +el.dataset.to || parseInt(el.innerText || 0);
            gsap.fromTo(el, {innerText:0}, {innerText: target, duration:2.2, ease:'power1.out', snap:{innerText:1}, onUpdate:function(){ el.innerText = Math.floor(this.targets()[0].innerText).toLocaleString(); },
                scrollTrigger: { trigger: el, start: 'top 90%', once:true }
            });
        });

        // Testimonial simple carousel
        (function(){
            const wrap = document.querySelector('.testimonials');
            if(!wrap) return;
            const items = wrap.querySelectorAll('.testimonial-card');
            let idx = 0;
            items.forEach((it,i)=>{ it.style.opacity = i===0 ? 1 : 0; it.style.pointerEvents = i===0 ? 'auto' : 'none'; });
            setInterval(()=>{
                items[idx].style.transition = 'opacity .8s'; items[idx].style.opacity = 0; items[idx].style.pointerEvents='none';
                idx = (idx+1)%items.length;
                items[idx].style.transition = 'opacity .8s'; items[idx].style.opacity = 1; items[idx].style.pointerEvents='auto';
            }, 4500);
        })();

        // Page transition - subtle on link clicks
        document.querySelectorAll('a[href]').forEach(a=>{
            if(a.target && a.target === '_blank') return;
            a.addEventListener('click', function(e){
                const href = a.getAttribute('href');
                if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
                const overlay = document.querySelector('.page-transition');
                if(overlay){ overlay.style.pointerEvents='auto'; overlay.style.opacity=1; gsap.to(overlay,{opacity:0, delay:0.7, duration:0.8}); }
            });
        });
    }

    // Basic skeleton loader removal once images loaded
    document.querySelectorAll('.hero-image').forEach(img=>{
        if(img.complete) img.closest('.hero-bg')?.classList.remove('skeleton');
        else img.addEventListener('load', ()=> img.closest('.hero-bg')?.classList.remove('skeleton'));
    });
});
