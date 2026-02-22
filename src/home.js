import "./styles.css";
import Project from "./project.js";
import pdialog from "./projectdialog.js";

export default function loadhome(){
const body=document.querySelector("body");
const add=document.querySelector(".add");
const list=document.querySelector(".list")

const dialog=document.querySelector(".dia");
dialog.classList.add("tododia");
const form=document.querySelector(".forproject")
const submit=document.querySelector(".btn")
const input=document.querySelector("input")



const projects=[];

/*default project init */
const def=document.querySelector(".first");
const newProject = new Project(def.value);
projects.push(newProject);

const pdiv=document.createElement("div");
pdiv.classList.add("screen");
pdiv.style.display="none";
body.append(pdiv);

const header=document.createElement("div");
header.classList.add("header");

const addicon=document.createElement("span");
addicon.classList.add("material-symbols-outlined");
addicon.textContent="add_2";
addicon.style.color="#25343F";
header.append(addicon);
pdialog(addicon,newProject);

const name=document.createElement("h1");
name.textContent=(def.textContent);
name.classList.add("name");
header.append(name);

newProject.container=pdiv;
newProject.container.append(header);
;


def.addEventListener("click", function(){
projects.forEach((p)=>{
p.container.style.display="none";
})
newProject.container.style.display="flex"
newProject.container.style.justifyContent="flex-start";
newProject.container.style.alignItems="flex-start";

})

/*dialog todo */ 



/*dialog project*/
add.addEventListener("click", function(){
    form.style.display="flex";
    form.style.justifyContent="center";
    form.style.alignItems="center";
    form.style.flexDirection="column";
    dialog.showModal();
})



/*submit*/
submit.addEventListener("click", function(e){
    e.preventDefault();
const h3=document.createElement("h3");
h3.classList.add("h3");
h3.textContent=input.value;
list.append(h3);

const newProject=new Project(input.value);
projects.push(newProject);

const pdiv=document.createElement("div");
pdiv.classList.add("screen");
pdiv.style.display="none";
body.append(pdiv);

const header=document.createElement("div");
header.classList.add("header");

const addicon=document.createElement("span");
addicon.classList.add("material-symbols-outlined");
addicon.textContent="add_2";
addicon.style.color="#25343F"
header.append(addicon);


const name=document.createElement("h1");
name.textContent=(input.value);
name.classList.add("name");
header.append(name);

newProject.container=pdiv;
newProject.container.append(header);



h3.addEventListener("click", function(){
projects.forEach((p)=>{
p.container.style.display="none";
})
newProject.container.style.display="flex"
newProject.container.style.justifyContent="flex-start";
newProject.container.style.alignItems="flex-start";

})
pdialog(addicon,newProject);

 input.value = "";
})










}


