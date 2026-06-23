import './App.css';
import { useState, useEffect } from 'react';

function App() {
  let [todolist, setTodolist] = useState([]);
  let saveTodolist = (event) => {
    let toname = event.target.toname.value;

    if (!todolist.includes(toname)) {
      let finaltodolist = [...todolist, toname];
      setTodolist(finaltodolist);
    } else {
      alert("already exist");
    }

    event.preventDefault();
  }

  let list = todolist.map((value, index) => {
    return (
      <Todolistitems
        value={value}
        key={index}
        indexNumber={index}
        todolist={todolist}
        setTodolist={setTodolist}
      />
    )
  })

  return (
    <div>
      <h1>TO DO LIST</h1>
      <form onSubmit={saveTodolist}>
        <input type='text' name='toname'></input><button>ADD</button>
      </form>
      <div className='outerdiv'>
        <ul>
          {list}
        </ul>
      </div>

    </div>
  );
}

export default App;


function Todolistitems({ value, indexNumber, todolist, setTodolist }) {

  let deleteRow = () => {
    let finalList = todolist.filter((v, i) => i != indexNumber);//filter (current_element,index)
    setTodolist(finalList);
  }

  return (
    <li>{value} <span className="cross" onClick={deleteRow}>&times;</span></li>
  )
}