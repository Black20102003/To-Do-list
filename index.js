const listcontainerTag=document.querySelector(".list-container");

const jsinputTag=document.querySelector(".js-input");
const AddbuttonTag=document.querySelector(".Add-button");

function Addinput(){

  let inputValue=jsinputTag.value;
  if(!inputValue){
    return;
  }
const liTag=document.createElement("li");
liTag.innerHTML=inputValue;

liTag.classList.add("licontainer");
liTag.innerHTML=`
<span>${inputValue}<span>
<button class="Check" ><i class="fa-solid fa-circle"></i></button>
<button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
`
listcontainerTag.append(liTag);

jsinputTag.value='';
saveData();

}
listcontainerTag.addEventListener("click",(e)=>{
if(e.target.closest(".Check")){
const li=e.target.closest("li");
if(!li.classList.contains("Completed")){
  li.classList.add("Completed");
  saveData();

}else{
  li.classList.remove("Completed");
  saveData();
}
}
if(e.target.closest(".delete-btn")){
  e.target.closest("li").remove();
  saveData()
  localStorage.removeItem();
}
})
jsinputTag.addEventListener("keyup",(event)=>{
if(event.key==="Enter"){
  Addinput();
}
})

function saveData(){
localStorage.setItem("Data",listcontainerTag.innerHTML);
}
function ShowData(){
  listcontainerTag.innerHTML=localStorage.getItem("Data")||"";
}
ShowData();