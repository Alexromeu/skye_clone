import { Button, Deco, Reveal, Section } from '../components/ui.jsx';
import { img } from '../site.js';

const WORK = [
  {
    icon: 'd38eddae-IMG_0319.png',
    title: 'Homework + Team Rituals',
    text: 'Practical assignments, gratitude exercises, and weekly connection activities that help the two of you work like a team again',
  },
  {
    icon: 'afa04777-Untitled-design.png',
    title: 'Attachment + Push Pull Dynamics',
    text: 'Understanding why one person may pursue while the other shuts down and how those patterns affect closeness and safety',
  },
  {
    icon: 'c1f98dbd-Untitled-design.png',
    title: 'Trust Repair + Infidelity Healing',
    text: 'Rebuilding trust through transparency, accountability, and repeated actions that restore emotional safety over time',
  },
  {
    icon: 'f1040732-Untitled-design.png',
    title: 'Repeat Conflict Patterns',
    text: 'Identifying why the same argument keeps resurfacing and learning how to interrupt the cycle before it escalates',
  },
  {
    icon: 'e3530643-Untitled-design.png',
    title: 'Fair Fighting Rules',
    text: 'Creating clear rules for conflict so disagreements stop turning into emotional injuries and start leading to understanding',
  },
  {
    icon: '780fd850-Untitled-design.png',
    title: 'Emotionally Intelligent Communication',
    text: 'Learning how to use i-statements naturally, slow defensiveness, and say what you actually mean in a way your partner can hear',
  },
];

const HEAVIER = [
  'Sometimes the relationship does not fall apart all at once.',
  'It starts to feel heavier little by little.',
  'The conversations turn critical faster than either of you want.',
  'One of you keeps trying to talk while the other shuts down.',
  'The same argument keeps finding it’s way back.',
  'The distance in the bedroom starts reflecting the distance everywhere else.',
  'The stress of infertility, parenting, grief, work or major life pressure begins to change the way you show up with each other.',
  'What once felt easy now feels tense.',
];

export default function Couples() {
  return (
    <>
      <Section theme="bright" bg={img('17751950-unsplash-image-LxLIWGRe8gs.jpg')} overlay={0.68}>
        <div className="container min-h-screen">
          <Reveal className="narrow center">
            <h1 className="hero-title">Couples Therapy</h1>
            <h2>
              For couples who still love each other but are exhausted by how hard things have felt
              lately
            </h2>
            <div className="btn-row center">
              <Button to="/getstarted">Start Rebuilding Together</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="white" bg={img('27ea48b2-IMG_0342.png')}>
        <Deco src={img('0727f58b-IMG_0331.png')} style={{ right: '8%', top: '12%', width: 90 }} />
        <Deco src={img('7b084c20-IMG_0341.png')} className="hide-mobile" style={{ right: '3%', top: '40%', width: 120 }} />
        <Reveal className="container narrow center">
          <h2>
            “When we fall in love we are often on our very best behavior. We lead with the healthiest
            side of ourselves. But as relationships progress, each person gets more real, more
            transparent, and therefore more vulnerable”
          </h2>
          <p className="quote-cite">
            — John m. Gottman, eight dates: essential conversations for a lifetime of love
          </p>
        </Reveal>
      </Section>

      <Section theme="bright-inverse">
        <div className="container grid-2">
          <Reveal className="rel">
            <Deco src={img('bbea9b2c-IMG_0357.png')} style={{ left: '-4%', bottom: '-6%', width: '45%', zIndex: 2 }} />
            <img
              className="rounded"
              src={img('c8dede1a-pexels-nazlisanova-31176495.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
          <Reveal delay={0.15} className="rel">
            {HEAVIER.map((line, i) => (
              <p key={i} className={i === 0 ? 'large' : ''}>
                {line}
              </p>
            ))}
            <img src={img('2953e10b-IMG_0352.png')} alt="" style={{ width: 120, marginTop: '1rem' }} />
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <div className="container">
          <Reveal>
            <h2 className="center" style={{ marginBottom: '3rem' }}>
              What we’ll work on together
            </h2>
          </Reveal>
          <div className="grid-3" style={{ rowGap: '3.5rem' }}>
            {WORK.map((w, i) => (
              <Reveal key={w.title} className="icon-card" delay={(i % 3) * 0.1}>
                <img src={img(w.icon)} alt="" />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="btn-row center" style={{ marginTop: '3rem' }}>
            <Button to="/getstarted">Learn how to break the cycle</Button>
          </div>
        </div>
      </Section>

      <Section theme="white">
        <Deco src={img('6e29e701-Untitled-design-7.png')} style={{ left: 0, top: 0, width: '100%', height: 90, objectFit: 'cover' }} />
        <div className="container grid-2" style={{ marginTop: '2rem' }}>
          <Reveal>
            <h3>Who can benefit from couples therapy?</h3>
            <p className="large">The short answer: all couples can.</p>
            <p>
              Many couples begin looking for support when the same issues keep resurfacing, conflict
              never fully feels resolved, or the relationship has started to feel more exhausting
              than connected.
            </p>
            <p>
              You may find yourselves having the same argument on repeat, one person pushing harder
              while the other shuts down, trust feeling shaky, or small disagreements turning into
              emotional distance that lasts far beyond the moment.
            </p>
            <p>
              If it feels like the relationship is caught in a cycle neither of you knows how to
              stop, couples counseling can help slow the pattern down, uncover what is really
              happening underneath the conflict, and create a healthier way of working through it
              together.
            </p>
            <div className="btn-row">
              <Button to="/getstarted">Take the first step as a team</Button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              className="arch"
              src={img('17751978-unsplash-image-klMk70RskNc.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
