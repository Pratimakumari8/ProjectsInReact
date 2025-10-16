import { useState, useEffect } from "react";

const App =()=>{
  const todos =[{
    title: "go to gym ",
    done: false
  },{
    title: "Eat food", 
    done: true
  }];
  const todosComponents = todos.map(todo => <Todo title = {todo.title} done= {todo.done}/>)
  return (
    <div>
      {todosComponents}
    </div>
  );
};
function Todo({title, done}){
  return <div>
    {title} - {done? "Done!": "Not done!"}
  </div>
}
 export default App;