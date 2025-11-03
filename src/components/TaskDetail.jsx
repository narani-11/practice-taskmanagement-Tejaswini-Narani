import { useParams, Link } from "react-router-dom";

const tasks = [
  { id: 1, title: "Complete React Assignment", description: "Work on the React Router activity." },
  { id: 2, title: "Review Hooks", description: "Go over useState and useEffect hooks." },
  { id: 3, title: "Submit Project", description: "Push your project to GitHub." },
];

function TaskDetail() {
  const { id } = useParams();
  const task = tasks.find((t) => t.id === parseInt(id));

  if (!task) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Task Not Found </h2>
        <p>The task with ID {id} doesn’t exist.</p>
        <Link to="/">Go Back to Task List</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <Link to="/">⬅ Back to Tasks</Link>
    </div>
  );
}

export default TaskDetail;
