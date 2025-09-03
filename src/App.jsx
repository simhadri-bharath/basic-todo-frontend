import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import EditTodoModal from "./components/EditTodoModal";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await getTodos();
    setTodos(response.data);
  };

  const handleAdd = async (todo) => {
    const response = await createTodo(todo);
    setTodos([...todos, response.data]);
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggle = async (todo) => {
    const updated = { ...todo, completed: !todo.completed };
    const response = await updateTodo(todo.id, updated);
    setTodos(todos.map((t) => (t.id === todo.id ? response.data : t)));
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const handleSave = async (updatedTodo) => {
    const response = await updateTodo(updatedTodo.id, updatedTodo);
    setTodos(todos.map((t) => (t.id === updatedTodo.id ? response.data : t)));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Todo App</h1>
      <TodoForm onSave={handleAdd} />
      <TodoList
        todos={todos}
        onDelete={handleDelete}
        onToggle={handleToggle}
        onEdit={handleEdit}
      />

      <EditTodoModal
        todo={editingTodo}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};

export default App;
