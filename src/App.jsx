import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    // const fetchTasks = async () => {
    //   // CHAMANDO A API
    //   const response = await fetch(
    //     "https://jsonplaceholder.typicode.com/todos?_limit=10",
    //     {
    //       method: "GET",
    //     }
    //   );
    //   // PEGAR OS DADOS QUE ELA RETORNA
    //   const data = await response.json();
    //   setTasks(data);
    // };
    // fetchTasks();
  }, []);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id == taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

  function ondeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id != taskId);
    setTasks(newTasks);
  }

  function onAddTasksClick(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-gray-900 flex justify-center p-6">
      <div className="w-[500px] bg-gray-400 rounded-2xl px-4 space-y-4">
        <h1 className="text-3xl text-slate-100 font-semibold text-center mt-2">
          Ready to add tasks?
        </h1>
        <AddTask onAddTasksClick={onAddTasksClick} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          ondeleteTaskClick={ondeleteTaskClick}
        />
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;
