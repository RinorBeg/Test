import { prisma } from "../lib/prisma";

export default async function Home() {
  const meals = await prisma.meal.findMany({
    orderBy:{date:"asc"},
    include:{registrations:true, services:true}
  });
  const meal = meals[1] ?? meals[0];
  const users = await prisma.user.findMany({orderBy:{id:"asc"}, take:50});
  const registered = meal?.registrations.length ?? 0;
  const served = meal?.services.length ?? 0;

  return <main className="shell">
    <header className="top">
      <div><h1>BBI ZÜRI WEST</h1><span>Essensplanung</span></div>
      <div className="kw">KW 33 · 10.–14. August 2026</div>
      <div className="avatar">TK</div>
    </header>
    <nav><b>Thomas Köstinger</b><a>Administration</a><a>Meine Anmeldung</a><a>Essensausgabe</a><a>Verwaltung</a></nav>
    <div className="notice">Anmeldeschluss Donnerstag, 12:00 Uhr für die folgende Woche</div>

    <section className="hero">
      <div className="eyebrow">ESSENSAUSGABE</div>
      <h2>{meal?.date.toLocaleDateString("de-CH",{weekday:"long",day:"2-digit",month:"short"})}</h2>
      <p className="meal">{meal?.title}</p>
      <button>Live-Ansicht</button>
    </section>

    <div className="days">{meals.map((m,i)=><div className={i===1?"day active":"day"} key={m.id}>
      {m.date.toLocaleDateString("de-CH",{weekday:"short",day:"2-digit",month:"short"})}
    </div>)}</div>

    <section className="stats">
      <div><strong>{registered}</strong><span>Angemeldet</span></div>
      <div><strong>{served}</strong><span>Ausgegeben</span></div>
      <div><strong>{registered-served}</strong><span>Noch offen</span></div>
      <div><strong>{Math.max(0,50-registered)}</strong><span>Nicht angemeldet</span></div>
    </section>

    <section className="list">
      <div className="toolbar"><input placeholder="Name suchen …"/><select><option>Alle Abteilungen</option></select><span>{registered} Personen</span></div>
      <div className="people">{users.map(u=><div className="person" key={u.id}>
        <div className="initials">{u.initials}</div><div><b>{u.name}</b><small>{u.department}</small></div>
        <span className={u.id%3===0?"serve":"check"}>{u.id%3===0?"Ausgeben":"✓"}</span>
      </div>)}</div>
    </section>
  </main>
}
