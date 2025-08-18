import { useState } from "react";

export default function TaskItem({ task, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    if (newText.trim()) {
      onUpdate(task.id, newText);
      setIsEditing(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "8px",
        margin: "4px 0",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            style={{ padding: "4px", marginRight: "6px" }}
          />
          <button onClick={handleSave} style={{ marginRight: "6px" }}>
            Save
          </button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span>{task.text}</span>
          <div>
            <button
              onClick={() => setIsEditing(true)}
              style={{
                background: "blue",
                color: "white",
                border: "none",
                padding: "4px 8px",
                borderRadius: "4px",
                marginRight: "6px",
                cursor: "pointer"
              }}
            >
              Edit
            </button>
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
        </>
      )}
    </div>
  );
}
