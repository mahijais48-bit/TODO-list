const todolist=[
    {name:'go to gym',dueDate:'2024-06-30'},
    {name:'learn javascript',dueDate:'2024-07-31'}
];

display();


function display(){

let todoListHTML='';

for (let i=0;i<todolist.length;i++){
    const todo=todolist[i];

const {name,dueDate}=todo;




    const html=`
    <div class="todo-row">
    <div class="taskname">${name}</div>
    <div class="duedate">${dueDate}</div>
    <button class="delete-btn" onclick="todolist.splice(${i},1); display();">
    Delete
    </button>
    </div>`;

    todoListHTML+=html;
   
}
 console.log(todoListHTML);

 document.querySelector('.todo-list')
 .innerHTML=todoListHTML;
}


function addtodo(){

    const name=document.querySelector('.input').value;
    
    const duedate=document.querySelector('.duedate').value;
   

    todolist.push({
        name: name,
        dueDate : duedate
    })
   
    document.querySelector('.input').value='';
    document.querySelector('.duedate').value='';
    display();

}