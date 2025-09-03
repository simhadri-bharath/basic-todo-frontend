import { Trash2, Edit, CheckCircle, XCircle } from "lucide-react";

const TodoList = ({ todos, onDelete, onToggle, onEdit }) => {
  if (!Array.isArray(todos) || todos.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-6 text-lg">
        ✨ No todos yet. Add one above!
      </p>
    );
  }

  return (
    <ul className="grid gap-4 max-w-2xl mx-auto">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`p-5 rounded-xl shadow-md border flex flex-col gap-2 transition hover:shadow-lg ${
            todo.completed ? "bg-green-50 border-green-300" : "bg-white"
          }`}
        >
          <div className="flex justify-between items-center">
            <h3
              className={`text-xl font-semibold ${
                todo.completed ? "line-through text-gray-500" : "text-gray-800"
              }`}
            >
              {todo.title}
            </h3>
            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${
                todo.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {todo.completed ? "✅ Completed" : "❌ Pending"}
            </span>
          </div>

          {todo.description && (
            <p className="text-gray-600">{todo.description}</p>
          )}

          <div className="flex gap-3 mt-3">
            <button
              onClick={() => onToggle(todo)}
              className="flex items-center gap-1 bg-indigo-500 text-white px-3 py-2 rounded-lg hover:bg-indigo-600 transition"
            >
              {todo.completed ? (
                <>
                  <XCircle className="w-4 h-4" /> Mark Pending
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" /> Mark Done
                </>
              )}
            </button>

            <button
              onClick={() => onEdit(todo)}
              className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600 transition"
            >
              <Edit className="w-4 h-4" /> Edit
            </button>

            <button
              onClick={() => onDelete(todo.id)}
              className="flex items-center gap-1 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
