export default function TaskItem({ task, onDelete }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "8px",
      margin: "4px 0",
      borderRadius: "4px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <span>{task.text}</span>
      <button
        onClick={() => onDelete(task.id)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "4px 8px",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Delete
      </button>
    </div>
  );
}
