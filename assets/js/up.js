(function(){
  /* Centralized payment endpoints for the two offers. */
  var paymentUrls={creator:'https://secure.wayforpay.com/payment/up-and-up',creatorPro:'https://secure.wayforpay.com/payment/up-and-repeat'};
  var page=document.querySelector('.up-page'); if(!page)return;
  var lightbox=document.querySelector('.up-lightbox'), lightboxImg=lightbox&&lightbox.querySelector('img'), lastTrigger, restoreScrollTop=0;
  var closeButton=lightbox&&lightbox.querySelector('[data-lightbox-close]');
  page.querySelectorAll('.up-image-button').forEach(function(button){button.addEventListener('click',function(){var img=button.querySelector('img');if(!img||!lightbox)return;lastTrigger=button;restoreScrollTop=window.pageYOffset||document.documentElement.scrollTop||0;lightboxImg.src=img.currentSrc||img.src;lightboxImg.alt=img.alt;lightbox.hidden=false;page.setAttribute('aria-hidden','true');document.body.classList.add('up-modal-open');if(closeButton)closeButton.focus({preventScroll:true});});});
  function close(){if(!lightbox)return;lightbox.hidden=true;page.removeAttribute('aria-hidden');document.body.classList.remove('up-modal-open');document.documentElement.scrollLeft=0;document.body.scrollLeft=0;window.scrollTo(0,restoreScrollTop);if(lastTrigger){try{lastTrigger.focus({preventScroll:true});}catch(error){lastTrigger.focus();}}}
  if(lightbox){if(closeButton)closeButton.addEventListener('click',close);lightbox.addEventListener('click',function(e){if(e.target===lightbox)close();});document.addEventListener('keydown',function(e){if(lightbox.hidden)return;if(e.key==='Escape'){close();return;}if(e.key==='Tab'){e.preventDefault();if(closeButton)closeButton.focus();}});}
  page.querySelectorAll('[data-payment]').forEach(function(button){button.addEventListener('click',function(){var key=button.getAttribute('data-payment').replace('-','');if(key==='creatorpro')key='creatorPro';var url=paymentUrls[key];if(url){window.location.href=url;return;}var note=page.querySelector('.up-payment-note');if(note){note.textContent='Платіжні посилання ще не підключені — залишаємо сторінку готовою до запуску оплати.';note.classList.add('up-payment-note-active');}button.blur();});});
})();
