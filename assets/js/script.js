let sidebarlinks=document.getElementById('sidebar-links')
let span=document.querySelectorAll('.span')

sidebarlinks.addEventListener('mouseenter',function(){
    span.forEach(function(item){
        item.style.display='block';
    })
})

sidebarlinks.addEventListener('mouseleave',function(){
    span.forEach(function(item){
        item.style.display='none';
    })
})


