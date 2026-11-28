const shareButton=document.querySelector('#share');
const toast=document.querySelector('#toast');
let toastTimer;

// The app is now published on Google Play. Keep the two store badges in sync
// without changing the visual layout of the landing page.
const googlePlayUrl='https://play.google.com/store/apps/details?id=com.trendzone.app';
document.querySelectorAll('.store-soon').forEach((badge)=>{
 const link=document.createElement('a');
 link.className='store-badge store-link';
 link.href=googlePlayUrl;
 link.target='_blank';
 link.rel='noopener';
 link.setAttribute('aria-label','فتح Trend Zone على Google Play');
 link.innerHTML='<img src="google-play-badge-selected.png" alt="احصل عليه من Google Play" width="667" height="207">';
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
