import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createTask, updateTask } from "../redux/tasksSlice";

export default function TaskForm({ onClose, categories, existing }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(existing?.title || "");
  const [description, setDescription] = useState(existing?.description || "");
  const [priority, setPriority] = useState(existing?.priority || "");
  const [dueDate, setDueDate] = useState(existing?.due_date || "");
  const [categoryId, setCategoryId] = useState(
    existing?.category_id || categories[0]?.id || ""
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = "Title is required";
    if (!categoryId) e.category = "Category is required";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    const payload = {
      title: title.slice(0, 255),
      description: description || null,
      priority: priority || null,
      category_id: Number(categoryId),
      due_date: dueDate || null,
    };
    try {
      if (existing && existing.id) {
        await dispatch(
          updateTask({ id: existing.id, patch: payload })
        ).unwrap();
      } else {
        await dispatch(createTask(payload)).unwrap();
      }
      onClose();
    } catch (err) {
      alert("Failed: " + (err.message || JSON.stringify(err)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="bg-white p-4 rounded shadow mb-4" onSubmit={onSubmit}>
      <div className="mb-2">
        <label className="block text-sm">Title *</label>
        <input
          className="w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <div className="text-red-600 text-sm">{errors.title}</div>
        )}
      </div>
      <div className="mb-2">
        <label className="block text-sm">Category *</label>
        <select
          className="w-full p-2 border rounded"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <div className="text-red-600 text-sm">{errors.category}</div>
        )}
      </div>

      <div className="mb-2">
        <label className="block text-sm">Description</label>
        <textarea
          className="w-full p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="flex gap-2 mb-2">
        <select
          className="p-2 border rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input
          type="date"
          className="p-2 border rounded"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="px-4 py-2 border rounded"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
