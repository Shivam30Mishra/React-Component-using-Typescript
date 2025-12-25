function App() {

  interface TodoType {
    title: string
    description: string
    done: boolean
  }

  interface TodoInput {
    todo: TodoType
  }

  function Todo({ todo }: TodoInput) {
    return (
      <div>
        <h1>{todo.title}</h1>
        <h2>{todo.description}</h2>
      </div>
    )
  }

  const userTodo: TodoType = {
    title: "Learn TypeScript",
    description: "Understand React + TS properly",
    done: false
  }

  return (
    <Todo todo={userTodo} />
  )
}

export default App
