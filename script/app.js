const admin = localStorage.getItem('admin');
if(!admin){
    window.location.href = `setAdmin.html`
}else{
    window.location.href = `userLogin.html`
}