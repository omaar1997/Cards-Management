import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../redux/tasksSlice";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function TaskListPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.tasks);
  const categories = useSelector((s) => s.categories.items);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks({ limit: 20 }));
  }, [dispatch]);

  const filtered = items.filter((t) =>
    categoryFilter === "all" ? true : t.category_id === Number(categoryFilter)
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <aside className="col-span-1 bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">Categories</h3>
        <select
          className="w-full p-2 border rounded"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="mt-4">
          <button
            className="w-full py-2 bg-blue-600 text-white rounded"
            onClick={() => setShowForm(true)}
          >
            Add Task
          </button>
        </div>
      </aside>

      <section className="col-span-3">
        {loading && <div>Loading tasks...</div>}
        {error && (
          <div className="text-red-600">
            Error: {error.message || JSON.stringify(error)}
          </div>
        )}

        {showForm && (
          <TaskForm
            onClose={() => setShowForm(false)}
            categories={categories}
          />
        )}

        <div className="mt-4">
          {filtered.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
          {filtered.length === 0 && !loading && (
            <div className="text-gray-500">No tasks found.</div>
          )}
        </div>
      </section>
    </div>
  );
}
