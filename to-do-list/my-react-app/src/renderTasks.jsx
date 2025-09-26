import { useState } from "react";

export default function Tasks({
  tasks,
  filter,
  handelEdit,
  handelDelete,
  handelstate,
}) {
  const [editInput, setEditeInput] = useState("");
  const [editId, setEditeId] = useState();

  const filteredTasks =
    filter === "All" ? tasks : tasks.filter((task) => task.state === filter);

  function handelCheck(id, state) {
    handelstate(id, state);
  }
  return (
    <div className="task-list-container">
      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className={
              task.state === "done" ? "task-row done" : "task-row in-progress"
            }
          >
            {task.title}
            <div className="actions">
              <input
                type="checkbox"
                checked={task.state === "done"}
                onChange={() => handelCheck(task.id, task.state !== "done")}
                className="check"
              />
              <button
                className="btn btn-delete"
                onClick={() => handelDelete(task.id)}
              >
                delete
              </button>
              <button
                className="btn btn-edit"
                onClick={() => setEditeId(task.id)}
              >
                edit
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Popup overlay and edit popup */}
      {editId !== undefined && (
        <div className="popup-overlay">
          <div className="popup active">
            <input
              value={editInput}
              onChange={(e) => setEditeInput(e.target.value)}
              type="text"
              placeholder="write the new task title"
              className="edit-input"
            />
            <button
              className="btn btn-confirm"
              onClick={() => handelEdit(editId, editInput)}
            >
              edit
            </button>
            <button
              className="btn btn-cancel"
              onClick={() => setEditeId(undefined)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
