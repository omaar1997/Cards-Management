import React from "react";
import { Link } from "react-router-dom";
import ImageWithFallback from "./ImageWithFallback";

export default function TaskCard({ task }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-3 flex gap-4">
      <div className="w-36 h-24 flex-shrink-0 overflow-hidden rounded">
        <ImageWithFallback
          src={task.image_url}
          alt={task.title}
          className="w-36 h-24"
        />
      </div>
      <div className="flex-1">
        <Link to={`/tasks/${task.id}`} className="text-lg font-semibold">
          {task.title}
        </Link>
        <div className="text-sm text-gray-600">
          {task.description?.slice(0, 140)}
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Due: {task.due_date || "—"}
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div
          className={`px-2 py-1 rounded text-white text-xs`}
          style={{ background: "#6b7280" }}
        >
          {task.priority || "none"}
        </div>
        <div className={`text-sm`}>{task.completed ? "Done" : "Pending"}</div>
      </div>
    </div>
  );
}
