const btnMobile =
document.getElementById("btn-mobile");

const menu =
document.getElementById("menu");

btnMobile.addEventListener("click",()=>{

menu.classList.toggle("active");

});

const topo =
document.getElementById("topo");

window.addEventListener("scroll",()=>{

if(window.scrollY > 400){

topo.style.display="block";

}else{

topo.style.display="none";

}

});

topo.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});