const shareButton=document.querySelector('#share');
const toast=document.querySelector('#toast');
let toastTimer;

// The app is now published on Google Play. Keep the two store badges in sync
// without changing the visual layout of the landing page.
const googlePlayUrl='https://play.google.com/store/apps/details?id=com.trendzone.app';
document.querySelectorAll('.store-soon').forEach((badge)=>{
 const link=document.createElement('a');
 link.className='store-soon store-link';
 link.href=googlePlayUrl;
 link.target='_blank';
 link.rel='noopener';
 link.setAttribute('aria-label','متوفر الآن على Google Play');
 link.innerHTML='<svg viewBox="0 0 24 28" aria-hidden="true"><path fill="#34a853" d="M2 1.8 14.8 14 2 26.2c-.5-.4-.8-1-.8-1.8V3.6c0-.8.3-1.4.8-1.8Z"/><path fill="#4285f4" d="m2 1.8 12.8 12.1 3.8-3.7L4.8 1.3C3.8.6 2.8 1 2 1.8Z"/><path fill="#fbbc04" d="m2 26.2 12.8-12.1 3.8 3.7-13.8 7.1c-1 .7-2 .1-2.8-.7Z"/><path fill="#ea4335" d="m14.8 14 3.8-3.8 3.2 1.8c1.1.6 1.1 1.8 0 2.4l-3.2 1.8-3.8-2.2Z"/></svg><span><small>متوفر الآن على</small><strong>Google Play</strong></span>';
 badge.replaceWith(link);
});

document.querySelectorAll('details').forEach((detail)=>{
 const summary=detail.querySelector('summary');
 const answer=detail.querySelector('p');
 if(summary && answer && summary.textContent.includes('متوفر على Google Play')){
  answer.textContent='التطبيق متوفر الآن على Google Play، ويمكنك أيضاً تنزيل نسخة أندرويد مباشرة من هذه الصفحة.';
 }
});

shareButton.addEventListener('click',async()=>{
 const url=new URL('./',location.href).href;
 try{
  if(navigator.share){await navigator.share({title:'Trend Zone',text:'كل احتياجاتك في مكان واحد. حمّل تطبيق Trend Zone للأندرويد.',url});return;}
  if(navigator.clipboard){await navigator.clipboard.writeText(url);toast.textContent='تم نسخ رابط الصفحة';}
  else{toast.textContent='رابط الصفحة: '+url;}
 }catch(error){if(error.name==='AbortError')return;toast.textContent='يمكنك نسخ رابط الصفحة من شريط العنوان';}
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.textContent='';},5500);
});
