const btnRef=document.getElementById("btn");
const pRef=document.getElementById("counter");
const buttonRef=document.getElementById("button");
const pref=document.getElementById("para");
const bodyRef=document.getElementsByTagName("body");
btnRef.addEventListener("click",()=>{
    alert("i am clicked");
})
buttonRef.addEventListener("click",()=>{
    pRef.innerHTML=Number(pRef.innerHTML)+1;
})
pref.addEventListener("mouseover",(e)=>{
alert("mouse comes");
})
bodyRef[0].addEventListener("keydown",(e)=>{
    alert("boom");
})