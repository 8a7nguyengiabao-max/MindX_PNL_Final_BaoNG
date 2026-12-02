import { useState } from "react";
import "./App.css";

const TABS = ["All", "Active", "Completed"];

export default function App() {
  const [tab, setTab] = useState("All");
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, title: "Do coding challenges", active: true },
    { id: 2, title: "Do coding challenges", active: true },
    { id: 3, title: "Do coding challenges", active: false },
  ]);

  const shown = todos.filter((t) =>
    tab === "All" ? true : tab === "Active" ? t.active : !t.active
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), title: text.trim(), active: true }]);
    setText("");
  };

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));

  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));

  const removeAll = () => setTodos(todos.filter((t) => t.active));

  return (
    <div className="container">
      <h1 className="title">#todo</h1>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={`tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab !== "Completed" && (
        <form className="add-form" onSubmit={handleAdd}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="add details"
          />
          <button type="submit">Add</button>
        </form>
      )}

      <ul className="list">
        {shown.map((t) => (
          <li key={t.id} className="item">
            <label>
              <input
                type="checkbox"
                checked={!t.active}
                onChange={() => toggle(t.id)}
              />
              <span className={!t.active ? "done" : ""}>{t.title}</span>
            </label>
            {tab === "Completed" && (
              <button className="trash" onClick={() => remove(t.id)}>
                🗑
              </button>
            )}
          </li>
        ))}
      </ul>

      {tab === "Completed" && shown.length > 0 && (
        <div className="footer">
          <button className="delete-all" onClick={removeAll}>
            🗑 delete all
          </button>
        </div>
      )}
    </div>
  );
}