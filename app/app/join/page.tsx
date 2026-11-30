import { group } from '../../content/site';

export const metadata = { title: 'Join Us' };

export default function Join() {
  return (
    <div className="wrap page">
      <h1>Join us</h1>
      <p className="lede">If you are interested in computational chemistry, molecular design, or a collaboration, tell us what you would like to work on.</p>
      <div className="topic-list">
        <section className="topic"><h2>Postgraduate students and postdocs</h2><p>Email Prof. Hanyu Gao with your research interests and CV. If relevant, briefly describe your programming experience.</p></section>
        <section className="topic"><h2>Undergraduate students</h2><p>Email Prof. Hanyu Gao with your interests and any relevant coursework or project experience.</p></section>
      </div>
      <a className="button" href={`mailto:${group.email}`}>Email <span aria-hidden="true">↗</span></a>
    </div>
  );
}
