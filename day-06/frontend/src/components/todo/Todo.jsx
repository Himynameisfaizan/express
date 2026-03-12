import React, { useEffect, useState } from "react";
import axios from "axios";
import "../task/Task"
import "./todo.css";
const Todo = (fetchedNotes) => {
  const [data, setData] = useState([]);

  // function fetchedNotes() {
  //   axios
  //     .get("http://localhost:3000/todo")
  //     .then((res) => {
  //       setData(res.data.todo);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // }


  // const formHandling = (e) => {
  //   e.preventDefault();
  //   const { title } = e.target.elements;
  //   console.log("Hello world", title.value);

  //   axios
  //     .post("http://localhost:3000/todo", {
  //       title: title.value,
  //     })
  //     .then((res) => {
  //       console.log("todo created successfully");
  //       fetchedNotes();
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });

  // };

  // function deleteTodo(id){
  //   axios.delete(`http://localhost:3000/todo/${id}`).then((res)=>{
  //     console.log('todo delete successfully');
  //     fetchedNotes()
      
  //   })
    
  // }

  function fetchedNotes(){
    axios.get("http://localhost:3000/todo").then((item)=>{
      setData(item.data.todo)
    })
  }

  
  useEffect(() => {
    fetchedNotes();
  }, []);

  function formHandling(e){
    e.preventDefault()
    const {title} = e.target.elements

    axios.post("http://localhost:3000/todo", {
      title : title.value
    }).then(()=>{
      console.log("todo created successfully");
      fetchedNotes()
    })
    
  }

  function deleteTodo(id){
    axios.delete(`http://localhost:3000/todo/${id}`)
    fetchedNotes()
  }

  function editTodo(id){
    console.log(id);
    
  }
  return (
    <>
      <div className="parent">
        <div className="heading">
          <div className="head">
            <h2>Todo List</h2>
          </div>
        </div>

        <div className="tasks">
          <div className="input">
            <form action="" onSubmit={formHandling} >
              <div className="border-effect">
                <input
                  name="title"
                  className="write"
                  type="text"
                  placeholder="Enter your today's task"
                />
                <input className="response" type="submit" value="Add" />
              </div>
            </form>
          </div>
        </div>

        <div className="results">
          {data.map((items) => {
            return (
              <div key={items._id} className="result">
                <div className="tick">
                  <img src="/icons/verified.svg" alt="" />
                </div>
                <div className="title">
                  <p>{items.title}</p>
                </div>
                <div className="trash">
                 <button onClick={()=>{deleteTodo(items._id)}}>
                   <img src="/icons/trash.svg" alt="" />
                 </button>
                 <button onClick={()=>{editTodo(items._id)}}>
                   <img src="/icons/edit.svg" alt="" />
                 </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </>
  );
};

export default Todo;
