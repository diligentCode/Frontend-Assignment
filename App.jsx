import React from "react";
import workData from "./data/work-items.json";

const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDue(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

function WorkRow({ item, today }) {
  const done = item.status === "done";
  const overdue = !done && item.due < today;

  return (
    <tr className={done ? "is-done" : ""}>
      <td className="id">{item.id}</td>
      <td className="title">{item.title}</td>
      <td className="client">{item.client}</td>
      <td className="brand-cell">{item.brand}</td>
      <td className="type">{item.type}</td>
      <td>
        <span className={`status ${item.status}`}>{STATUS_LABELS[item.status]}</span>
      </td>
      <td>
        <span className={`priority ${item.priority}`}>{item.priority}</span>
      </td>
      <td className="owners">{item.owners.join(" · ")}</td>
      <td className={overdue ? "due is-overdue" : "due"}>{formatDue(item.due)}</td>
    </tr>
  );
}

export default function App() {
  const { today, items } = workData;
  const clients = [...new Set(items.map(item => item.client))];

  return (
    <>
      <aside className="sidebar">
        <div className="brand">Workspace</div>
        <nav>
          <p className="nav-label">Production</p>
          <a className="nav-link is-active" href="#">All work</a>
          <a className="nav-link" href="#">Shoots</a>
          <a className="nav-link" href="#">Post</a>
          <a className="nav-link" href="#">Deliveries</a>

          <p className="nav-label">Clients</p>
          <div>
            {clients.map(client => (
              <a key={client} className="nav-link" href="#">{client}</a>
            ))}
          </div>

          <p className="nav-label">Internal</p>
          <a className="nav-link" href="#">Admin</a>
          <a className="nav-link" href="#">Hiring</a>
        </nav>
      </aside>

      <main className="main">
        <header className="page-head">
          <p className="eyebrow">Production</p>
          <h1>All work</h1>
          <p className="subtitle">{items.length} items across {clients.length} clients</p>
        </header>

        <table className="work-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Client</th>
              <th>Brand</th>
              <th>Type</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Owners</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <WorkRow key={item.id} item={item} today={today} />
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
