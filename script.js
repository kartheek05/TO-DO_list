let todotasks = JSON.parse(localStorage.getItem('tosolist'))||[]
function addtask(){
    let inp = document.getElementById('inp')
    if(inp.value == ""){
        alert('Please Enter The Value')
    }
    todotasks.push(inp.value)
    console.log(todotasks)
    localStorage.setItem('todolist',JSON.stringify(todotasks))
    inp.value = ''

    displaytask()
}
function displaytask(){
    let tasklist = document.getElementById('tasklist')
    let data = JSON.parse(localStorage.getItem('todolist'))
    tasklist.innerHTML = data.map((val,ind)=>{
        return `
        <div class = 'task'>
        <h3>${val}</h3>
        <button class= 'delete-btn' onclick = 'deletetask(${ind})'>Delete</button>
        </div>`
    }).join('')
}

function deletetask(index){
    let data = JSON.parse(localStorage.getItem('todolist'))
    let filterdata = data.filter((val,ind)=>{
        return index!=ind
    })
    localStorage.setItem('todolist',JSON.stringify(filterdata))
    displaytask()
}