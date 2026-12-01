/* História da Ysa: efeito suave, sem bloquear o conteúdo. */
document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.story-section');
  if (!section) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  const heading = section.querySelector('.story-word-reveal');
  if (heading) {
    const words = heading.textContent.trim().split(/\s+/);
    heading.replaceChildren();
    words.forEach((word,i) => {
      const span=document.createElement('span');
      span.className='story-word'; span.textContent=word;
      span.style.setProperty('--word-delay', `${250+i*65}ms`);
      heading.append(span,document.createTextNode(' '));
    });
  }
  section.querySelectorAll('.story-fade').forEach((el,i)=>el.style.setProperty('--fade-delay',`${550+i*160}ms`));
  section.classList.add('story-animate');
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){
      section.classList.add('is-visible'); observer.disconnect();
    }
  },{threshold:0.08});
  observer.observe(section);
});
