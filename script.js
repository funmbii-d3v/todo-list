const add= document.getElementById("add")
const addTaskBtn= document.querySelector(".add-task")
const container= document.querySelector(".task-manager")
const addTask= ()=>{
    addTaskBtn.addEventListener("click", function(){
        if(add.value===""){
            alert("please enter a new task")
            console.log(true)
        }
        else{
            const task= document.querySelector(".tasks")
            const tick= document.createElement("input")
            tick.type= "checkbox"
            const text= document.createElement("p")
            text.textContent= add.value
            const remove= document.createElement("button.remove")
            remove.textContent= "Remove"
            remove.style.backgroundColor= "red"
            remove.style.padding= "7.5px"
            remove.style.color= "white"
            remove.style.borderRadius= "12px"
            remove.style.border= "none"
            remove.style.cursor="pointer"
            //
            tick.addEventListener("change", function(){
                if(tick.checked){
                    text.style.textDecoration= "line-through"
                    console.log("null");
               }else{
                    text.style.textDecoration= "none"
                    console.log("void");
                }
            })
            //
            remove.addEventListener("click", function(){
                container.removeChild(task)
            })
            task.appendChild(tick)
            task.appendChild(text)
            task.appendChild(remove)
            console.log(false)

            add.value=""
        }
        }
    )
}
addTask()