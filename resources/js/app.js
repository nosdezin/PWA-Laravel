import './bootstrap';

if('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js',{scope:'/'}).then(function (registration){
        console.log('Sucesso');
    }).catch(registrationError=>{
        console.log('falhou');
    })
}