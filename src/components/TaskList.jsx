import { Link } from "react-router-dom";

const tasks = [
  { id: 1, title: "Complete React Assignment", description: "Work on the React Router activity." },
  { id: 2, title: "Review Hooks", description: "Go over useState and useEffect hooks." },
  { id: 3, title: "Submit Project", description: "Push your project to GitHub." },
];

function TaskList() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Task List</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/task/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
