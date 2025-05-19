const searchIcon = document.querySelector('.navbar .search i');
searchIcon.addEventListener('click',function(){
    const value = document.querySelector('.navbar .search input').value.trim();
    if(!value)  return;
    window.location.href = `books.html?value=${encodeURIComponent(value)}`;
})

document.addEventListener('keypress',function(e){
    if(e.key === 'Enter')
        searchIcon.click();
})