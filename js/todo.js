const text = document.getElementById('todoText')
const btn = document.getElementById('btn')
const list = document.getElementById('list')

text.focus();

function addTodo() {
    let li = document.createElement("li")
    li.innerHTML = text.value;
    li.classList.add("list-group-item");
    li.classList.add("border-warning");
    list.append(li);    //prepend
    text.focus();
    text.value = "";
}

//element --> dom event --> fun()
btn.onclick = function () {
    addTodo();
}


//btn.onclick = addTodo;

// element --> dom event --> fun(object)
text.onkeydown = function(e) {
    if(e.key == "Enter" && e.keyCode == 13)
        addTodo();
}