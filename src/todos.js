//todos.js
const title = document.getElementById("title");
const description = document.getElementById("description");
const due_date = document.getElementById("date");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const domElems = [title,description,due_date,priority];
const content = document.getElementById("content");

const toDos= (function(){ 
    const todoList = {Inbox:[]};  

    function getList(){ 
        return todoList;
    }  

    function getKeys(){
        return Object.keys(todoList);
    }

    return {getList,getKeys}; 
})();  

export const createTodo = function(){ 
    let task = {};  
    task.id = crypto.randomUUID();
    for (let i = 0; i < domElems.length; i++){  
        let key = domElems[i].name;
        if(key == "priority"){ 
            task[key] = getValue(domElems[i]);
        }else{ 
            task[key] = domElems[i].value;
        }
    } 
    addToList(toDos,task,getValue(category));
    displayTasks();
} 

const addToList = function(list,task,cat){ 
    const keys = list.getKeys(); 

    for (let i  = 0; i < keys.length; i++){ 
        if (keys[i] == cat){ 
            list.getList()[cat].push(task);
            return;
        } 
    } 
    list[cat] = [task];
}

const getValue = function (domObj){ 
    const selectedIdx = domObj.selectedIndex;
    return domObj.options[selectedIdx].value;
}

const displayTasks = function(){ 
    resetDOM();
    let val = getValue(category)
    const obj = toDos.getList()[val]; 

    for (let i = 0; i < obj.length; i++){ 
        const article = document.createElement("article");
        const removeBtn = document.createElement("button");
        const text = document.createElement("p");
        let hash = obj[i];
        for (let key in hash){  
            if(key == "title"){ 
                text.textContent += hash[key];
            }
        }

        removeBtn.addEventListener('click',function(){ 
            removeTask(i,val);
        })

        text.classList.add("tasktxt");
        removeBtn.classList.add("taskbtns");
        article.append(removeBtn,text);
        content.appendChild(article);
    }
}


const resetDOM = function(){ 
    content.innerHTML = "";
} 

const removeTask = function(idx,category){ 
    toDos.getList()[category].splice(idx,1); 
    displayTasks();
}