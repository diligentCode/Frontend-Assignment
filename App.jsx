import React, { useState } from "react";
import { Layers, CalendarDays, ListChecks, Clock, Ban, CalendarCheck, Flag } from "lucide-react";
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
    <article className="row">
      <div className="task">
        <strong>{item.title}</strong>
        <small>{item.id} · {item.type}</small>
      </div>
      <div className="client">{item.client}<small>{item.brand}</small></div>
      <span className={"status " + item.status}>{statuses[item.status]}</span>
      <span className={"priority " + item.priority}><Flag size={14} />{item.priority}</span>
      <div className="owners">
        {item.owners.map(id => (
          <span key={id} className={"avatar " + id} title={names[id]} aria-label={names[id]}>{id}</span>
        ))}
      </div>
      <div className={late ? "late" : "date"}>
        {formatDate(item.due)}
        {late && <small>{daysLate} {daysLate === 1 ? "day" : "days"} late</small>}
        {item.due === today && item.status !== "done" && <small>Today</small>}
      </div>
    </article>
  );
}

export default function App() {
  const [group, setGroup] = useState(groups[0]);
  const items = work.items;
  const visible = items.filter(group.match);

  return (
    <>
      <header>
        <div className="wrap bar">
          <div className="logo"><Layers size={25} />Forma Studio</div>
          <span className="section">Production</span>
        </div>
      </header>
      <main className="wrap">
        <div className="heading">
          <h1>All work</h1>
          <span><CalendarDays size={16} />{formatDate(today, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
        </div>
        <div className="cards">
          {groups.map(option => (
            <button key={option.label} aria-pressed={group === option} onClick={() => setGroup(option)}>
              <span><option.icon size={18} />{option.label}</span>
              <b>{items.filter(option.match).length}</b>
              <div className="pattern" />
            </button>
          ))}
        </div>
        <section>
          <div className="row labels">
            <span>Task</span><span>Client</span><span>Status</span>
            <span>Priority</span><span>Owners</span><span>Due date</span>
          </div>
          {visible.map(item => <WorkRow key={item.id} item={item} />)}
        </section>
      </main>
    </>
  );
}
