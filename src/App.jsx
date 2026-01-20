import { useEffect, useState } from "react";
import AddTask from "./Components/AddTask";
import Tasks from "./Components/Tasks";
import { v4 } from "uuid";
import Title from "./Components/Title";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]); //sempre que tasks for alterado, a função será executada

  useEffect(() => {
    const fetchTasks = async () => {
      //Chamar a API
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        },
      );

      //Pegar os dados que ela retorna
      const data = await response.json();
      //Amarzenar/Persistir os dados no State
      setTasks(data);
    };
    fetchTasks();
  }, []); //Lista vazia = executada na primeira vez que a aplicação é executada

  function onTaskClick(taskId) {
    const newTask = tasks.map((task) => {
      //preciso autalizar essa tarefa
      if (task.id == taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }

      //não preciso atualizar essa tarefa
      return task;
    });
    setTasks(newTask);
  }

  function onDeleteClick(taskId) {
    const newTask = tasks.filter((task) => task.id !== taskId);

    setTasks(newTask);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteClick={onDeleteClick}
        />
      </div>
    </div>
  );
}

export default App;
