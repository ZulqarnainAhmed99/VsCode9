let todolist = JSON.parse(localStorage.getItem('todolist')) || [];
ShowTodos();
function addtodos() {
  let inputelement = document.querySelector("#todolist");
  let dateElement = document.querySelector("#tododate");
  let haveDate = dateElement.value;
  let gettodos = inputelement.value;
  todolist.push({ items: gettodos, dates: haveDate });
  SavetoLocalStorage();
  inputelement.value = "";
  dateElement.value = "";
  ShowTodos();
}
function DeletationOfTodo(index) {
todolist.splice(index, 1);
SavetoLocalStorage();
ShowTodos();
}
function SavetoLocalStorage() {
  localStorage.setItem('todolist', JSON.stringify(todolist))
}
function ShowTodos() {
  let newhtml = ``;
  let ContainerElement = document.querySelector(".todo-container");
  for (let index = 0; index < todolist.length; index++) {
    let todoitem = todolist[index].items;
    let dateitem = todolist[index].dates;
    newhtml += `
                <span>${todoitem}</span>
                <span>${dateitem}</span>
                <button onclick="DeletationOfTodo(${index})"  id="tododelete">Delete</button>
                `;
  }
  ContainerElement.innerHTML = newhtml;
}
