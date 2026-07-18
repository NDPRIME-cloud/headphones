


document.addEventListener("DOMContentLoaded", ()=>{
const addBtn = document.getElementById('add-button')
const textarea = document.getElementById('input-text')
const container = document.getElementById('list-container')


function add(){
   let text = textarea.value.trim()
   if(text === ""){
    alert('Please add Task!');
    return;
   }
//to dectect duplicate inputs
   let tasks = container.getElementsByTagName('li')
   for(let task of tasks ){
    // task.firstChild.nodeValue === text? alert('Task already added!') : ""
    if (task.firstChild.nodeValue === text){
        alert('Task already added!');
        return;
    }
    
   }




   const li = document.createElement('li')
   li.textContent =text 


   const removebtn = document.createElement('button')
   removebtn.textContent = 'Remove'
   removebtn.onclick= function (){
    container.removeChild(li)
   }
   li.appendChild(removebtn)



   container.appendChild(li)

   textarea.value =  ""

   
}
addBtn.addEventListener('click',add)
textarea.addEventListener('keypress', function (event){
    if (event.key === "Enter"){
        add()
    }
})
})