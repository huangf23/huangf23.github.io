const items=document.querySelectorAll('[data-en]')
items.forEach(el=>el.dataset.zh=el.innerHTML)
function setLanguage(en){
 try{sessionStorage.setItem('language',en?'en':'zh')}catch{}
 document.documentElement.lang=en?'en':'zh-CN'

 items.forEach(el=>el.innerHTML=en?el.dataset.en:el.dataset.zh)
}
document.querySelector('#language').onclick=()=>setLanguage(document.documentElement.lang!=='en')
try{if(sessionStorage.getItem('language')==='en')setLanguage(true)}catch{}
