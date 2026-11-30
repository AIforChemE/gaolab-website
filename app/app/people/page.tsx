import { group, people } from '../../content/site';

export const metadata = { title: 'People' };

export default function People() {
  return (
    <div className="wrap page">
      <h1>People</h1>
      <section className="pi">
        <p className="eyebrow">Principal investigator</p>
        <h2>Prof. Hanyu Gao</h2>
        <p>Prof. Hanyu Gao is an Assistant Professor in the {group.department} at HKUST. He earned his PhD from Northwestern University and completed postdoctoral research at MIT.</p>
        <a href={`mailto:${group.email}`}>{group.email}</a>
      </section>
      {people.map(({ role, names }) => (
        <section className="people-section" key={role}>
          <h2>{role}</h2>
          <ul className="people-grid">{names.map((name) => <li key={name}>{name}</li>)}</ul>
        </section>
      ))}
    </div>
  );
}
