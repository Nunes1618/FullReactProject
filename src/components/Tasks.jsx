import { ChevronRightIcon, DeleteIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { toast } from "react-toastify";

function Tasks({ tasks, onTaskClick, ondeleteTaskClick }) {
  const navigate = useNavigate();

  function seeDetailsPage(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }

  // AS LINHAS 18, 19, 46 & 48 TRATA A VISIBILIDADE DA LISTA DE TAREFAS
  return (
    <>
      {tasks.length > 0 ? (
        <ul className="space-y-4 bg-gray-900 rounded-md p-6 shadow">
          {tasks.map((task) => (
            <li key={task.id} className="flex gap-2">
              <button
                onClick={() => onTaskClick(task.id)}
                className={`bg-gray-700 w-full text-white p-2 rounded-md text-left ${
                  task.isCompleted ? "line-through" : ""
                }`}
              >
                {task.title}
              </button>
              <Button onClick={() => seeDetailsPage(task)}>
                <ChevronRightIcon />
              </Button>
              <Button
                onClick={() => {
                  ondeleteTaskClick(task.id);
                  toast.info("Tarefa deletada");
                }}
              >
                <TrashIcon />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-900 font-semibold text-2xl">
          Nenhuma tarefa disponível.
        </p>
      )}
    </>
  );
}

export default Tasks;
