let cl = console.log;


let todoArr = [
    {
        todoItem: 'CSS',
        todoId: 'f5d19452-bf3c-446f-910e-15d9419b2b60'

    },
    {
        todoItem: 'JS and Es6',
        todoId: '158d6352-0629-463d-b032-be9dfbd75c94'
    }
]

const ControltodoItem = document.getElementById('todoItem')
const todoForm = document.getElementById('todoForm');
const todoAddBtn = document.getElementById('todoAddBtn')

function snackerBar(msg, iconValue){
    Swal.fire({
        title : msg,
        timer : 3000,
        icon : iconValue
    })
}



function createList(arr){
    let result = ` <ul class="list-group">`

    arr.forEach(ele=>{
        result += `
                     <li id ="${ele.todoId}" class="list-group-item justify-content-between d-flex align-item-center">
                                <strong>${ele.todoItem}</strong>
                                <div>
                                    <i onclick="OnEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                                   <i onclick="OnRemove(this)" class="fa-solid fa-trash fa-2 text-danger role-button"></i> 
                                </div>
                            </li>
        
        `

        result += `</ul>`

        const todoContainer = document.getElementById('todoContainer');
        todoContainer.innerHTML = result
    })
}
createList(todoArr);



function onTodoSubmit (eve){
    eve.preventDefault()

    let TODO_OBJ ={
        todoItem : ControltodoItem.value,
        todoId : Date.now().toString()
    }
    todoForm.reset();

    todoArr.unshift(TODO_OBJ)

    let li = document.createElement('li');
    li.id = TODO_OBJ.todoId

    li.className = `list-group-item d-flex justify-content-between align-item-center`

    li.innerHTML = `
                       <strong>${TODO_OBJ.todoItem}</strong>
                       <div>
                            <i onclick="OnEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary role-button"></i>
                              <i onclick="OnRemove(this)" class="fa-solid fa-trash fa-2 text-danger role-button"></i> 
                        </div>
    
    
    `

    let ul = document.querySelector('#todoContainer ul')

    ul.append(li)

    snackerBar(`The TodoItem with ${TODO_OBJ.todoId} is Added successFully !!!`, `success`)

}

function OnRemove (ele){
    let REMOVE_ID = ele.closest('li').id
    let getConfirm = confirm(`Are you sure, you Want to remove TodoItem with id${ REMOVE_ID}`)
     if(getConfirm){
    let GetIndex = todoArr.findIndex(t=> t.todoId === REMOVE_ID);

    todoArr.splice(GetIndex,1)

    ele.closest('li').remove()

    snackerBar(`The TodoItem With Id ${REMOVE_ID} is Remove Successfully!!!`, `success`);
     }
}

let EDIT_ID
function OnEdit(ele){
   EDIT_ID = ele.closest('li').id

   let EDIT_OBJ = todoArr.find(t=> t.todoId === EDIT_ID);

   ControltodoItem.value = EDIT_OBJ .todoItem
   todoAddBtn.classList.add('d-none');
   TodoUpdatedBtn.classList.remove('d-none');

}


function onTodoUpdate(){
    let UPDATE_OBJ = {
        todoItem : ControltodoItem.value,
        todoId : EDIT_ID

    }
    todoForm.reset();

    let getIndex = todoArr.findIndex(t => t.todoId === EDIT_ID)

    todoArr[getIndex] = UPDATE_OBJ;

    todoAddBtn.classList.remove('d-none');
    TodoUpdatedBtn.classList.add('d-none')

    let li = document.getElementById(EDIT_ID).firstElementChild
    li.innerText = UPDATE_OBJ.todoItem

    snackerBar(`The TodoItem with ${UPDATE_OBJ.todoId} UPdated Successfully !!`, `success`)
}



todoForm.addEventListener('submit', onTodoSubmit)
TodoUpdatedBtn.addEventListener('click', onTodoUpdate)







