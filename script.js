const form=document.querySelector('#contact-form');
if(form) form.addEventListener('submit',event=>{
event.preventDefault();
const d=new FormData(form);
const content='Nom : '+d.get('nom')+'\nEmail : '+d.get('email')+'\n\n'+d.get('message');
const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
const a=document.createElement('a');a.href=url;a.download='message-portfolio.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
document.querySelector('#statut').textContent='Votre message a été préparé.';
});
