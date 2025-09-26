import Tasks from "./renderTasks";
import { useState } from "react";
export default function TaskApp() {
  const [tasks, setTask] = useState([
    {
      id: 1,
      title: "Build a personal portfolio website",
      state: "in-progress",
    },
    {
      id: 2,
      title: "Create a simple e-commerce frontend",
      state: "in-progress",
    },
    { id: 3, title: "Build REST API for blog posts", state: "in-progress" },
    {
      id: 4,
      title: "Connect frontend to backend with Axios",
      state: "in-progress",
    },
    { id: 5, title: "Solve 10 LeetCode easy problems", state: "in-progress" },
    { id: 6, title: "Make website responsive", state: "done" },
    { id: 7, title: "Deep dive into React Hooks", state: "in-progress" },
    { id: 8, title: "Implement JWT Authentication", state: "in-progress" },
    { id: 9, title: "Deploy project to Vercel", state: "in-progress" },
  ]);
  const [c, setC] = useState(10);
  const [newtask, setNewtask] = useState("");
  const [filter, setFilter] = useState("in-progress");

  function UpdateFilter(f) {
    setFilter(f);
  }
  function handelDelete(id) {
    setTask(tasks.filter((t) => t.id !== id));
  }
  function handelEdit(id, newtitle) {
    setTask(
      tasks.map(function (t) {
        if (t.id === id) {
          return { ...t, title: newtitle };
        }
        return t;
      })
    );
  }
  function handelstate(id, newState) {
    setTask(
      tasks.map(function (t) {
        if (t.id === id) {
          return { ...t, state: newState ? "done" : "in-progress" };
        }
        return t;
      })
    );
  }
  function handelAddTask() {
    setTask([...tasks, { id: c, title: newtask, state: "in-progress" }]);
    setC(c + 1);
    setNewtask("");
  }
  return (
    <>
      <div className="show-btns warm-btns">
        <button onClick={() => UpdateFilter("in-progress")}>in progress</button>
        <button onClick={() => UpdateFilter("done")}>Done</button>
        <button onClick={() => UpdateFilter("All")}>All</button>
      </div>

      {/*this is a <ul></ul>  contain list of tasks */}
      <Tasks
        tasks={tasks}
        filter={filter}
        handelDelete={handelDelete}
        handelEdit={handelEdit}
        handelstate={handelstate}
        className="tasks-list warm-list"
      ></Tasks>

      <div className="add-task warm-add-task">
        <button onClick={() => handelAddTask()}>Add</button>
        <input
          type="text"
          value={newtask}
          onChange={(e) => setNewtask(e.target.value)}
          placeholder="task title"
        />
      </div>
    </>
  );
}
