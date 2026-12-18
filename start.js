(async()=>{
 const msg=document.getElementById('msg');
 if(!/^#[\w-]{43}$/.test(location.hash))return;
 msg.textContent='正在打开…';
 try{
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(location.hash.slice(1).replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const response=await fetch('data.bin');if(!response.ok)throw Error();
 const b=new Uint8Array(await response.arrayBuffer());
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
 const app=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 document.title='考研英语';
 const style=document.createElement('style');style.textContent=app.css;document.head.append(style);
 document.body.innerHTML=app.body;window.webCharts=app.charts;
 for(const s of app.scripts){
 const src=URL.createObjectURL(new Blob([s],{type:'text/javascript'}));
 await new Promise((resolve,reject)=>{const tag=document.createElement('script');tag.src=src;tag.onload=resolve;tag.onerror=reject;document.head.append(tag)});
 URL.revokeObjectURL(src);
 }
 }catch{document.body.replaceChildren(msg);msg.textContent='无法打开，请核对完整链接并使用新版浏览器重试。'}
})();
