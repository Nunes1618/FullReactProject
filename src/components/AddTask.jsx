import { useState } from "react";
import Input from "./Input";
import { toast } from "react-toastify";

function AddTask({ onAddTasksClick }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 bg-gray-950 rounded-md p-6 shadow flex flex-col">
      <Input
        type="text"
        placeholder="Type your name's taks"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        type="text"
        placeholder="Type the description of the task"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            toast.error("Preencha os campos para adicionar uma tarefa");
            return;
          }
          onAddTasksClick(title, description);
          setTitle("");
          setDescription("");
          toast.success("Tarefa adicionada com sucesso");
        }}
        className="text-white rounded-md font-semibold px-4 py-2 bg-gray-700 cursor-pointer duration-250"
      >
        Add an task
      </button>
    </div>
  );
}

export default AddTask;
