import React, { useState } from "react";
import { ListChecks, Clock, Ban, CalendarCheck, Search, ArrowUpDown, Sun, Moon } from "lucide-react";
import work from "./data/work-items.json";
import { people } from "./data/people-and-clients.json";

const today = work.today;
const names = Object.fromEntries(people.map(person => [person.initials, person.name]));
const statuses = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done"
};

function isLate(item) {
  return item.status !== "done" && item.due < today;
}

const groups = [
  { label: "All work", icon: ListChecks, match: () => true },
  { label: "Overdue", icon: Clock, match: isLate },
  { label: "Due today", icon: CalendarCheck, match: item => item.due === today && item.status !== "done" },
  { label: "Blocked", icon: Ban, match: item => item.status === "blocked" }
];

function formatDate(date, options = { month: "short", day: "numeric" }) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", options);
}

function WorkRow({ item }) {
  const late = isLate(item);
  const daysLate = (Date.parse(today) - Date.parse(item.due)) / 86400000;

  return (
    <tr className={item.status === "done" ? "is-done" : ""}>
      <td className="id">{item.id}</td>
      <td className="title">{item.title}</td>
      <td className="client">{item.client}</td>
      <td className="brand-cell">{item.brand}</td>
      <td className="type">{item.type}</td>
      <td className="state"><span className={"status " + item.status}>{statuses[item.status]}</span></td>
      <td className={"priority " + item.priority}>{item.priority}</td>
      <td className="owners">
        <span title={item.owners.map(id => names[id]).join(", ")}>{item.owners.join(" · ")}</span>
        <span className="fullNames">{item.owners.map(id => names[id]).join(", ")}</span>
      </td>
      <td className={late ? "due is-overdue" : "due"}>
        {formatDate(item.due)}
        {late && <small>{daysLate} {daysLate === 1 ? "day" : "days"} late</small>}
        {item.due === today && item.status !== "done" && <small>Today</small>}
      </td>
    </tr>
  );
}

const stages = {
  Shoots: ["Shoot Prep", "Script", "Storyboard"],
  Post: ["Thumbnail", "Caption Copy", "Sound Mix", "Edit Feedback", "Online Cut", "Colour Grade", "Offline Cut"],
  Deliveries: ["Final Delivery"]
};

const priorities = ["urgent", "high", "normal", "low"];
const clients = [...new Set(work.items.map(item => item.client))];

function compareItems(a, b, sort) {
  const dateOrder = a.due.localeCompare(b.due);
  const priorityOrder = priorities.indexOf(a.priority) - priorities.indexOf(b.priority);

  if (sort === "Due date") return dateOrder;
  if (sort === "Priority") return priorityOrder || dateOrder;
  if (sort === "Task name") return a.title.localeCompare(b.title);

  const doneOrder = Number(a.status === "done") - Number(b.status === "done");
  return doneOrder || dateOrder || priorityOrder;
}

const extraItems = [];
for (let copy = 2; copy <= 5; copy++) {
  for (const item of work.items) {
    extraItems.push({ ...item, id: item.id + "-" + copy });
  }
}
const datasets = {
  Normal: work.items,
  Empty: [],
  Overloaded: [...work.items, ...extraItems]
};

export default function App() {
  const [stage, setStage] = useState("");
  const [group, setGroup] = useState(groups[0]);
  const [mode, setMode] = useState("Normal");
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const items = datasets[mode];
  const [search, setSearch] = useState("");
  const [client, setClient] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("Focus first");

  function clearFilters() {
    setStage("");
    setGroup(groups[0]);
    setSearch("");
    setClient("");
    setStatus("");
  }

  const scoped = items.filter(item => !stage || stages[stage].includes(item.type));
  const visible = scoped.filter(item => {
    if (!group.match(item)) return false;
    if (client && item.client !== client) return false;
    if (status && item.status !== status) return false;

    const owners = item.owners.map(id => names[id]);
    const fields = [item.title, item.id, item.type, item.client, item.brand, item.priority, ...item.owners, ...owners];
    return fields.join(" ").toLowerCase().includes(search.trim().toLowerCase());
  });

  visible.sort((a, b) => compareItems(a, b, sort));

  return (
    <div className={dark ? "app dark" : "app"}>
      <aside className="sidebar">
        <div className="brand">Workspace</div>
        <nav>
          <p className="nav-label">Production</p>
          <button className="nav-link" aria-pressed={!stage && !client} onClick={clearFilters}>All work</button>
          {Object.keys(stages).map(name => (
            <button className="nav-link" key={name} aria-pressed={stage === name} onClick={() => {
              clearFilters();
              setStage(name);
            }}>{name}</button>
          ))}
          <p className="nav-label">Clients</p>
          {clients.map(name => (
            <button className="nav-link" key={name} aria-pressed={client === name} onClick={() => {
              clearFilters();
              setClient(name);
            }}>{name}</button>
          ))}
        </nav>
      </aside>
      <main className="main">
        <header className="page-head">
          <div>
            <p className="eyebrow">Production</p>
            <h1>{stage || "All work"}</h1>
            <p className="subtitle">{scoped.length} items across {new Set(scoped.map(item => item.client)).size} clients</p>
          </div>
          <div className="settings">
            <span>{formatDate(today, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
            <select className="mode" aria-label="Data state" value={mode} onChange={e => {
              setMode(e.target.value);
              clearFilters();
            }}>
              {Object.keys(datasets).map(key => <option key={key} value={key}>{key} ({datasets[key].length})</option>)}
            </select>
            <button className="theme" aria-label="Toggle dark mode" aria-pressed={dark} onClick={() => {
              setDark(!dark);
              localStorage.setItem("theme", dark ? "light" : "dark");
            }}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>
        <div className="cards">
          {groups.map(option => (
            <button key={option.label} aria-pressed={group === option} onClick={() => setGroup(option)}>
              <span><option.icon size={18} />{option.label}</span>
              <b>{scoped.filter(option.match).length}</b>
            </button>
          ))}
        </div>
        <section>
          <div className="tools">
            <label className="search">
              <Search size={17} />
              <input type="search" aria-label="Search tasks" placeholder="Search tasks, brands or owners" value={search} onChange={e => setSearch(e.target.value)} />
            </label>
            <select aria-label="Client" value={client} onChange={e => setClient(e.target.value)}>
              <option value="">All clients</option>
              {clients.map(name => <option key={name}>{name}</option>)}
            </select>
            <select aria-label="Status" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {Object.keys(statuses).map(key => <option key={key} value={key}>{statuses[key]}</option>)}
            </select>
            <label className="sort">
              <ArrowUpDown size={15} />
              <select aria-label="Sort tasks" value={sort} onChange={e => setSort(e.target.value)}>
                <option>Focus first</option>
                <option>Due date</option>
                <option>Priority</option>
                <option>Task name</option>
              </select>
            </label>
          </div>
          {(stage || client || status || search || group !== groups[0]) && (
            <div className="results">
              <span aria-live="polite">{visible.length} of {scoped.length} tasks</span>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}
          <table className="work-table" aria-label="Production tasks">
            <thead>
              <tr>
                <th>ID</th><th>Title</th><th>Client</th><th>Brand</th><th>Type</th>
                <th>Status</th><th>Priority</th><th>Owners</th><th>Due</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(item => <WorkRow key={item.id} item={item} />)}
            </tbody>
          </table>
          {visible.length === 0 && <p className="empty">{items.length ? "No matching tasks. Try clearing your filters." : "No work yet. Tasks will appear here when added."}</p>}
        </section>
      </main>
    </div>
  );
}
