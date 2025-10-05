function InputBox({toDo,setTodo,addTodo}){
    return(
      <div className="input">
          <input
            value={toDo}
            onChange={(e) => setTodo(e.target.value)}
            type="text"
            placeholder="🖊️ Add item..."
          />
          <i
            onClick={addTodo}
            className="fas fa-plus"
          ></i>
        </div>
    )
}
export default InputBox