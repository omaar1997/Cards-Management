import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getTaskById, updateTask, deleteTask } from "../redux/tasksSlice";
import ImageWithFallback from "../components/ImageWithFallback";

export default function TaskDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { activeTask, loading, error } = useSelector((s) => s.tasks);
  const categories = useSelector((s) => s.categories.items);

  useEffect(() => {
    if (id) dispatch(getTaskById(id));
  }, [id, dispatch]);

  if (loading) return <div>Loading task...</div>;
  if (error)
    return (
      <div className="text-red-600">
        Error: {error.message || JSON.stringify(error)}
      </div>
    );
  if (!activeTask) return <div>Task not found.</div>;

  const category = categories.find((c) => c.id === activeTask.category_id);

  const toggleDone = () =>
    dispatch(
      updateTask({
        id: activeTask.id,
        patch: { completed: !activeTask.completed },
      })
    );
  const onDelete = async () => {
    if (!confirm("Delete this task?")) return;
    await dispatch(deleteTask(activeTask.id));
    navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <button
        className="text-sm text-blue-600 mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
      <h2 className="text-2xl font-bold mb-2">{activeTask.title}</h2>
      {category && (
        <div
          className="mb-2 inline-flex items-center px-2 py-1 rounded"
          style={{ background: category.color || "#eee", color: "#fff" }}
        >
          <img src={category.icon_url} alt="icon" className="w-4 h-4 mr-2" />
          {category.name}
        </div>
      )}

      <div className="my-4">
        <ImageWithFallback
          src={activeTask.image_url}
          alt={activeTask.title}
          className="w-full h-64 object-cover rounded"
        />
      </div>

      <p className="mb-4">
        {activeTask.description || <em>No description</em>}
      </p>
      <div className="flex gap-2 mb-4">
        <div>
          Priority: <strong>{activeTask.priority || "none"}</strong>
        </div>
        <div>
          Due: <strong>{activeTask.due_date || "—"}</strong>
        </div>
        <div>
          Status:{" "}
          <strong>{activeTask.completed ? "Completed" : "Active"}</strong>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-2 border rounded" onClick={toggleDone}>
          {activeTask.completed ? "Mark Active" : "Mark Completed"}
        </button>
        <button
          className="px-3 py-2 border rounded"
          onClick={() => navigate(`/`)}
        >
          Edit
        </button>
        <button
          className="px-3 py-2 border rounded text-red-600"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
