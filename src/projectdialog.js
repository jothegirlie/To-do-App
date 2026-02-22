import "./styles.css";
import todo from "./todo.js";

const todoform=document.querySelector(".todoform");
const tododialog=document.querySelector(".tododialog");
tododialog.classList.add("tododialog");

const submit=document.querySelector(".todosub");

let active=null;

const title = document.querySelector("#tit");
const desc = document.querySelector("#desc");
const date = document.querySelector("#date");
const prio = document.querySelector("#prio");


export default function pdialog(addicon,project){
addicon.addEventListener("click", function(){
      active = project;
    tododialog.showModal();

  
})  }

submit.addEventListener("click", function(e){
e.preventDefault();
    const newTodo = new todo(title.value, desc.value, date.value, prio.value);
    active.todos.push(newTodo);


const tododiv=document.createElement("div");
tododiv.classList.add("tododiv");

const indiv=document.createElement("div");
indiv.classList.add("indiv");


const indiv2=document.createElement("div");
indiv2.classList.add("indiv2");

if(prio.value==="Not Important"){
    indiv2.style.backgroundColor="green"
} else if(prio.value==="Not so Important"){
    indiv2.style.backgroundColor="orange"
}else if(prio.value==="Important") {indiv2.style.backgroundColor="red";}

tododiv.append(indiv2);



const name=document.createElement("h1");
name.classList.add("todostuff")
name.textContent=title.value;
const descri=document.createElement("h3");
descri.textContent=desc.value;
descri.classList.add("todostuff")
const dated=document.createElement("h3");
dated.textContent=date.value;descri.textContent=desc.value;
dated.classList.add("todostuff")
indiv.append(name,descri,dated);
tododiv.append(indiv);

const indiv3=document.createElement("div");
indiv3.classList.add("indiv3");
const checkbox=document.createElement("input");
checkbox.type="checkbox";
checkbox.classList.add("check")
indiv3.append(checkbox);



checkbox.addEventListener("click", function(){ 
if(checkbox.checked===true) {
        tododiv.style.backgroundColor="gray";}
        else tododiv.style.background="#25343F"
})



const del=document.createElement("button");
del.textContent="Delete";
del.classList.add("del");
indiv3.append(del);
tododiv.append(indiv3);


del.addEventListener("click", function(){
    tododiv.value="";
    tododiv.remove();
})


active.container.append(tododiv);



title.value="";
desc.value="";
date.value="";
prio.value="";


})







