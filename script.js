const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
tampilkanTodos();

form.addEventListener("submit", function(event) {
  event.preventDefault(); 
  const teks = input.value.trim();
  if (teks === "") return; 

  todos.push({ teks: teks, selesai: false }); 
  simpanData();
  tampilkanTodos();
  input.value = ""; 
});

function tampilkanTodos() {
  list.innerHTML = ""; 
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo.teks;

    if (todo.selesai) {
      li.classList.add("completed");
    }

    li.addEventListener("click", () => {
      todo.selesai = !todo.selesai;
      simpanData();
      tampilkanTodos();
    });

    const hapusBtn = document.createElement("button");
    hapusBtn.textContent = "🗑";
    hapusBtn.addEventListener("click", (e) => {
      e.stopPropagation(); 
      todos.splice(index, 1);
      simpanData();
      tampilkanTodos();
    });

    li.appendChild(hapusBtn);
    list.appendChild(li);
  });
}

function simpanData() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
