import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Accordion, Button, Eyebrow, Reveal, Section, useScrollProgress } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';

const SPECIALTIES = [
  { title: 'Couples Therapy', to: '/services', image: '1fb877f7-pexels-shkrabaanthony-7579107.jpg' },
  { title: 'Grief + Loss Therapy', to: '/new-page-1', image: '562e08d5-pexels-ivan-s-6788756.jpg' },
  { title: 'Expats', to: '/expats', image: '1a698edd-pexels-lensloji-264847388-21544306.jpg' },
  { title: 'Life Transitions', to: '/lifetransitions', image: '5e8f55f1-pexels-tiago-torres-3081471-4674680.jpg' },
];

const GRIEF_TEXT = (
  <>
    <p>
      I support clients navigating death-related grief, including the loss of a loved one, family
      member, friend, partner, pregnancy, pet, or another meaningful relationship. Death loss can
      shift your sense of normal, impact your relationships, bring up complicated emotions, and
      leave you trying to function while carrying a pain that does not always make sense to other
      people.
    </p>
    <p>
      I also support clients through other types of grief, because grief is not only about death.
      You may be grieving a relationship, a divorce, a version of yourself, a career change, a move,
      infertility, family estrangement, a major life transition, or the life you thought you would
      have by now.
    </p>
    <p>
      Grief can also be complex, meaning it may feel layered, confusing, delayed, complicated by the
      relationship, or hard to explain. I also work with anticipatory grief, which can happen when
      you are grieving before a loss fully happens, such as during illness, caregiving, major change,
      or the slow ending of something meaningful.
    </p>
    <p>
      My approach to grief is grounded, honest, and supportive. We do not rush it, minimize it, or
      force you to “move on.” We make space for what hurts while also helping you find ways to keep
      living, functioning, and reconnecting with yourself over time.
    </p>
  </>
);

const FOCUS = [
  {
    title: 'Relationship transitions and communication',
    body: (
      <>
        <p>
          This work focuses on the spaces where relationships begin to shift, whether through
          conflict, distance, or changing needs.
        </p>
        <p>
          Support is centered on helping individuals and couples understand patterns, strengthen
          communication, and move through transitions with greater clarity and intention. The goal
          is not simply to resolve conflict, but to create emotional safety, deeper understanding,
          and more sustainable connection.
        </p>
      </>
    ),
  },
  { title: 'Grief and Loss', body: GRIEF_TEXT },
  { title: 'Life Transitions', body: GRIEF_TEXT },
];

function Barrier() {
  const ref = useRef(null);
  useScrollProgress(ref, '.barrier-item');
  return (
    <Section theme="white-bold" className="barrier" sectionRef={ref}>
      <img className="barrier-item barrier-envelope" src={img('d67e718a-IMG_0334.png')} alt="" aria-hidden="true" />
      <img className="barrier-item barrier-stars" src={img('77d0dde9-IMG_0339.png')} alt="" aria-hidden="true" />
      <img className="barrier-item barrier-seal" src={img('11fc39d1-IMG_0333.png')} alt="" aria-hidden="true" />
      <Reveal className="container center rel">
        <h2>
          Breaking the barriers for mental health support <em>at home and abroad.</em>
        </h2>
      </Reveal>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img src="/hero.jpeg" alt="" />
        </div>
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-inner container">
          <div className="hero-copy">
            <p className="eyebrow hero-anim">Planted Abroad</p>
            <h1 className="hero-title hero-anim">
              Therapy for the <em>messy, human</em> seasons of life
            </h1>
            <p className="large hero-anim">
              Down-to-earth, no-fluff support for relationships, grief and life transitions
            </p>
            <div className="btn-row hero-anim">
              <Button to={CONSULT_URL}>Request a Consultation</Button>
              <Button to="/specialties" variant="ghost">My Specialties</Button>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* For the people who look fine */}
      <Section theme="white">
        <div className="container grid-2 align-start">
          <Reveal variant="left">
            <h2>For the people who look fine on the outside</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="large">
              You’re still going to work, answering texts, taking care of everyone else, and doing
              what needs to be done.
            </p>
            <p>
              But your relationship is strained, grief keeps showing up in unexpected ways, or life
              has changed so much you barely recognize this version of yourself.
            </p>
            <p>
              You don’t need more fluff, vague advice, or a space where you feel like you have to
              perform being okay.
            </p>
            <p>
              You need honest support, practical tools, and a therapist who can help you make sense
              of what this season is asking of you.
            </p>
            <p>
              <em>This is an affirming therapy space where all identities are welcome.</em>
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Barrier statement: seal, envelope, stars */}
      <Barrier />

      {/* My Specialties */}
      <Section theme="white">
        <div className="container">
          <Reveal className="center">
            <Eyebrow className="center">Specialties</Eyebrow>
            <h2 style={{ marginBottom: '3rem' }}>My Specialties</h2>
          </Reveal>
          <div className="grid-4 carousel">
            {SPECIALTIES.map((s, i) => (
              <Reveal key={s.title} className="card" delay={i * 0.1}>
                <Link to={s.to} className="card-img" aria-label={s.title} tabIndex={-1}>
                  <img src={img(s.image)} alt="" loading="lazy" />
                </Link>
                <span className="card-num">0{i + 1}</span>
                <h3 style={{ fontSize: 'var(--h4)' }}>{s.title}</h3>
                <Button to={s.to} variant="ghost">Learn More</Button>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Meet Skye */}
      <Section
        theme="white-bold"
        className="meet-section"
        bg="/back_portrait.jpeg"
        overlay={0.78}
        bgPosition="50% 30%"
      >
        <div className="container meet">
          <Reveal className="meet-copy">
            <Eyebrow>About</Eyebrow>
            <h2>Meet Skye</h2>
            <h4>The human behind the therapy</h4>
            <p className="large">
              I’m Skye, a down-to-earth millennial therapist for relationships, grief and life
              transitions.
            </p>
            <p>
              I believe therapy should feel human. You shouldn’t have to clean it up before bringing
              it to therapy. This is a space where you can show up exactly as you are, say the hard
              things out loud, and leave with practical tools that actually help in real life.
            </p>
            <p>
              My approach is warm, real, and no fluff, rooted in emotional honesty, clarity, and
              support that meets you where you are.
            </p>
            <div className="btn-row">
              <Button to="/about">Learn More</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Focus areas */}
      <Section theme="white" className="focus">
        <div className="container grid-sidebar">
          <Reveal variant="left">
            <img
              className="arch"
              src={img('cc35dea5-04a54796-7164-47c5-8639-afbd84f59ec6.png')}
              alt="Skye, seated in a green chair"
              loading="lazy"
              style={{ width: '100%', maxWidth: 360, background: 'var(--cream)' }}
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Accordion items={FOCUS} />
          </Reveal>
        </div>
      </Section>

      {/* Closing invitation */}
      <Section theme="black" bg="/back_ground.jpeg" overlay={0.7} bgPosition="50% 70%">
        <Reveal className="container narrow center min-h-half">
          <div>
            <h2 className="upper">LET’S TALK ABOUT WHAT you NEED</h2>
            <p className="large">
              There’s no pressure and no commitment here. Just a space to see if this feels like the
              right support for you.
            </p>
            <div className="btn-row center">
              <Button to={CONSULT_URL}>Request a Consultation</Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
