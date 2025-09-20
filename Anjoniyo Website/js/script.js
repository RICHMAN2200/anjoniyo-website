    // Mobile nav toggle
    function toggleMobile(){
      const el = document.getElementById('mobileNav');
      el.style.display = (el.style.display === 'block') ? 'none' : 'block';
    }
    function closeMobile(){ document.getElementById('mobileNav').style.display='none'; }

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lbImg = lightbox.querySelector('img');
    function openLightbox(img){
      lbImg.src = img.src;
      lightbox.classList.add('open');
    }
    function closeLightbox(e){
      if(e.target === lightbox) lightbox.classList.remove('open');
    }

    // Fake form submit (replace with real endpoint/server)
    function submitForm(e){
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert('Thanks ' + name + '! Your message was sent. (This is a demo — connect a backend to process requests.)');
      e.target.reset();
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (ev)=>{
        const href = a.getAttribute('href');
        if(href.length>1){
          ev.preventDefault();
          const target = document.querySelector(href);
          if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
          closeMobile();
        }
      })
    })
