import { Accordion, Button, Deco, Reveal, Section } from '../components/ui.jsx';
import { CONSULT_URL, PORTAL_URL, img } from '../site.js';

const FEEL = [
  'More anxious than you thought you would',
  'Disconnected or isolated',
  'Unsure how to build real community',
  'Stuck between who you were in the U.S. and who you are now',
  'Homesick, even when you don’t want to be',
];

const SUPPORT = [
  { icon: '7faf2088-Untitled-design-43.png', quote: '"Communication was top-notch and the final outcome was even better than we imagined."' },
  { icon: 'a891cebc-Untitled-design-43.png', quote: '“A professional team that delivers on their promises.”' },
  { icon: 'be0e9d02-IMG_0357.png', quote: '“Their attention to detail and commitment to quality truly stood out.”' },
  { icon: 'ea3d903c-IMG_0357.png', quote: '“Every detail was thoughtfully executed. We\'re thrilled with the outcome.”' },
];

const DIFFERENCE = [
  {
    title: 'Traditional Therapy',
    body: (
      <p>
        Traditional therapy is regulated by state and country-specific licensing rules. Once you
        cross borders, those rules change quickly, and many providers are limited in who they can
        see, how they can work, and where clients must physically be located.
      </p>
    ),
  },
  {
    title: 'Coaching',
    body: (
      <p>
        Getting started is simple. Reach out through our contact form or schedule a call—we’ll walk
        you through the next steps and answer any questions along the way.
      </p>
    ),
  },
  {
    title: 'Therapy-ish',
    body: (
      <>
        <p>This is not traditional therapy, and for many people, that’s actually a relief.</p>
        <p>
          This service is intentionally structured in such a way that you can remain consistent
          with support without location restriction.
        </p>
        <p>
          There’s no diagnosis, no insurance paperwork, and no pressure to fit your life into a
          clinical box. What you get instead is consistent, thoughtful support that meets you where
          you are and moves at a pace that makes sense for real life.
        </p>
        <p>
          I bring my full training and experience as a licensed professional into this work, even
          though this service itself isn’t therapy. That means I’m paying attention to emotional
          patterns, nervous system responses, and the things beneath the surface. You get the
          benefit of that clinical insight as we talk about emotions, relationships, boundaries,
          identity and things that shape how you move through the world. At the same time, we keep
          an eye on what you actually need to function, feel steadier and make decisions that align
          with your values.
        </p>
        <p>There’s depth here, but there’s also practicality. Nothing performative. Nothing forced.</p>
      </>
    ),
  },
  {
    title: 'Similarities',
    body: (
      <p>
        You can reach us anytime via our contact page or email. We aim to respond quickly—usually
        within one business day.
      </p>
    ),
  },
];

const FAQS = [
  {
    title: 'Will this still work if I move again or travel often?',
    body: (
      <p>
        Yes. This support was created for people whose lives don’t stay in one place. Because it
        isn’t tied to insurance or location-based clinical systems, we can continue working together
        as your location changes, whether you’re moving within the U.S. or living abroad. The goal is
        continuity, not starting over every time life shifts.
      </p>
    ),
  },
  {
    title: 'How do I do get started with you?',
    body: (
      <>
        <p>
          Getting started is simple. You can reach out through the link below and we’ll take it from
          there. We’ll start with a short 15-20 minute conversation to see if this feels like a good
          fit. There’s no pressure to commit beyond that first step. The goal is to make sure the
          support feels right for you and your life.
        </p>
        <Button to={PORTAL_URL}>Request a Consultation</Button>
      </>
    ),
  },
];

export default function Expats() {
  return (
    <>
      <Section theme="white-bold">
        <div className="container min-h-screen">
          <Reveal className="narrow center">
            <h1 className="hero-title">Therapy-ish for Expats</h1>
            <h2 style={{ margin: 0 }}>Not Traditional Therapy.</h2>
            <h2>Not Coaching.</h2>
            <h3>
              This is intentional, structured, clinically informed support for Americans who are
              building a life outside of the U.S.
            </h3>
            <div className="btn-row center">
              <Button to={CONSULT_URL}>Book Your Free Consultation</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="bright-inverse">
        <div className="container grid-2">
          <Reveal>
            <h2>
              If you’re here, you’ve probably already realized moving abroad is exciting. And
              also…disorienting, lonely, and a little heavier than expected.
            </h2>
            <p className="large">You might feel:</p>
            <ul className="check-list">
              {FEEL.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="large">This is where our work begins.</p>
          </Reveal>
          <Reveal delay={0.15} className="rel">
            <Deco src={img('8d2b3161-Untitled-design-4.png')} style={{ left: '-10%', top: '12%', width: '30%', zIndex: 2 }} />
            <Deco src={img('efc4e3ec-Asset-28.png')} style={{ right: '-4%', top: '-4%', width: '28%', zIndex: 2 }} />
            <img
              className="arch"
              src={img('1977e6aa-pexels-esrageziyor-45760220-7473301.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <Deco src={img('a8e79fdd-Untitled-design-33.png')} style={{ inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
        <Reveal className="container narrow rel">
          <h2>Support for Expats (Therapy-ish)</h2>
          <p className="large">
            Traveling abroad is exciting. Living abroad is a different kind of experience.
          </p>
          <p>
            After the pictures are posted and daily life sets in, the same emotional needs you had
            before you had before the move are still there. Some may have been addressed already,
            others may be showing up for the first time or just more clearly now. Either way,
            relocation doesn’t cancel out your need for steady mental health support.
          </p>
          <p>
            I created this space with that reality in mind. I was born and raised in the United
            States and now live abroad (for the second time) and I understand that finding the right
            support overseas can be harder than people expect. Providers may be well trained but they
            don’t always understand your cultural context. You can end up spending a lot of time
            explaining yourself, translating experiences, or feeling like something keeps getting
            missed. This space was created to reduce that gap, so you don’t have to start from
            scratch or carry the full weight of explaining yourself life every time you show up.
          </p>
        </Reveal>
      </Section>

      <Section theme="bright">
        <div className="container">
          <Reveal>
            <p className="large center" style={{ marginBottom: '2.5rem' }}>
              What this support looks like
            </p>
          </Reveal>
          <div className="grid-4">
            {SUPPORT.map((s, i) => (
              <Reveal key={s.quote} className="icon-card" delay={i * 0.1}>
                <img src={img(s.icon)} alt="" />
                <h2 style={{ fontSize: 'var(--h4)' }}>{s.quote}</h2>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section theme="white-bold" bg={img('a6d48a61-Untitled-design-23.png')} style={{ minHeight: 260 }}>
        <div style={{ height: 120 }} />
      </Section>

      <Section theme="black">
        <div className="container grid-2 align-start">
          <Reveal>
            <h3>What’s the difference between therapy, therapy-ish and coaching?</h3>
            <img src={img('684c2aa4-IMG_0352.png')} alt="" style={{ width: 160, marginTop: '1rem' }} />
          </Reveal>
          <Reveal delay={0.15}>
            <Accordion items={DIFFERENCE} />
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <Reveal className="container narrow">
          <h3>Your brain has learned just adapting is what keeps you safe.</h3>
          <p>Somewhere along the way, you became really good at adjusting.</p>
          <p>Reading the room.</p>
          <p>Blending in.</p>
          <p>Being “easy” so things don’t get complicated.</p>
          <p>
            Because when you’re in a new country, new culture, or even just far from home… standing
            out can feel risky.
          </p>
          <p>So you became the one who figures it out.</p>
          <p>The one who doesn’t need too much.</p>
          <p>The one who keeps going, even when it’s overwhelming.</p>
          <p className="large">And now?</p>
          <p className="large">You’re tired… but you don’t even know what you need anymore.</p>
        </Reveal>
      </Section>

      <Section theme="light">
        <div className="container grid-2 align-start">
          <Reveal>
            <h1>FAQs</h1>
            <img src={img('4abcd403-Untitled-design-29.png')} alt="" style={{ width: '80%', maxWidth: 360 }} />
          </Reveal>
          <Reveal delay={0.15}>
            {FAQS.map((f) => (
              <div key={f.title} style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: 'var(--h4)' }}>{f.title}</h2>
                {f.body}
              </div>
            ))}
            <p>
              Yes! I work with both individuals and couples. Some people come on their own to have a
              steady space to talk things through, while others come as a couple to navigate
              communication, transition or the strain that living abroad can put on a relationship.
              The structure stays the same: supportive, non-diagnostic and grounded in real life
            </p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
