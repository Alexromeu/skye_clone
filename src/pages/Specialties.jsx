import { Button, Reveal, Section } from '../components/ui.jsx';
import { PORTAL_URL, img } from '../site.js';

function Service({ image, reverse, children }) {
  return (
    <Section theme="light">
      <div className="container grid-2 align-start">
        <Reveal className={`sticky-media ${reverse ? 'order-last' : ''}`} variant={reverse ? 'right' : 'left'}>
          <img
            className="rounded"
            src={img(image)}
            alt=""
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
          />
        </Reveal>
        <Reveal delay={0.15}>{children}</Reveal>
      </div>
    </Section>
  );
}

const STEPS = [
  {
    n: '01',
    title: 'LET’S talk FIRST (IT’S free)',
    text: 'We start with a quick call to get to know each other and talk about what you’re looking for; whether it’s individual support or relationship work. It’s pressure free and helps us see if we’re a good fit.',
  },
  {
    n: '02',
    title: 'GET set UP (onboarding)',
    text: 'If we decide to move forward, you’ll complete a short on boarding process that includes intake/consent forms, policies, payment options, and a few situational questions.',
  },
  {
    n: '03',
    title: 'SESSION ONE and THE work AHEAD!',
    text: 'Our first full session is where we dive into what’s been going on, start identifying patterns, and clarify your goals. From there we meet consistently. Building skills, breaking old patterns, improving communication, and creating real change. You’ll get guidance, tools and support all along the way',
  },
];

export default function Specialties() {
  return (
    <>
      <Section theme="white" bg={img('17626127-pexels-samson-katt-5255218.jpg')} overlay={0.8}>
        <div className="container min-h-screen">
          <Reveal className="narrow center">
            <h2 className="upper hero-title">
              CULTIVATING LASTING change, THROUGH intentional WORK TOGETHER
            </h2>
          </Reveal>
        </div>
      </Section>

      <Service image="17626127-pexels-natasha-fernandez-811575.jpg">
        <h4>1:1 THERAPY</h4>
        <p>
          This is where we dig in and do the work. Our first session will look a little different
          from the rest because I’ll need to get to know you, compile a psychosocial assessment,
          determine a diagnosis using DSM-V, and create a treatment plan tailored to your goals. (For
          clients in Texas and Idaho ONLY)
        </p>
        <h4 style={{ marginTop: '2rem' }}>1:1 THERAPY-ish</h4>
        <p>
          We start the work on day one. I still need to get to know you. Your childhood, your story,
          your favorite NFL team, all of it. But here we get to be more creative with our goals. They
          don’t have to be clinical, and we can work together for as long as feels helpful. And the
          best part? We don’t have to add diagnoses to your medical record. Huge plus for you.
        </p>
        <p className="rate">Rate: $125 per session</p>
        <Button to={PORTAL_URL}>Request a Consultation</Button>
      </Service>

      <Service image="17644417-unsplash-image-ddcLX7Iis44.jpg" reverse>
        <h4>GROUP THERAPY-ish (Starting mid 2026)</h4>
        <p>
          Groups are only offered as therapy-ish, which means anyone can participate. Small groups
          are a great alternative or complement to one-on-one sessions. Each group will have 6-8
          adults and will run for 6 weeks. During that time, we’ll cover distress tolerance,
          interpersonal effectiveness, and mindfulness skills.
        </p>
        <p><strong>WHAT’S INCLUDED:</strong></p>
        <ul className="check-list">
          <li>Six weekly 75-90 minute group sessions focused on real skill-building and honest conversations</li>
          <li>A small, supportive group (6-8 adults) so you can connect without feeling lost in the crowd</li>
          <li>Weekly DBT-based tools covering distress tolerance, interpersonal effectiveness, and mindfulness</li>
          <li>Guided worksheets + take-home practices to help you apply what you learn between sessions</li>
          <li>A private group environment (closed group: same people from start to finish)</li>
          <li>A therapy-ish space with no diagnosis, no clinical labels, and nothing added to your medical record</li>
          <li>A community of people who get it so you don’t have to do the work alone</li>
        </ul>
        <p className="rate">Rate: $45 per session</p>
        <Button to={PORTAL_URL}>Request a Consultation</Button>
      </Service>

      <Service image="1a4421f3-unsplash-image-R0AcRWwysl8.jpg">
        <h4>COUPLES THERAPY-ish</h4>
        <p className="large">Couples…Couples….Couples.</p>
        <p>
          I actually love love working with couples. And from the feedback I get, couples love
          working with me too.I love seeing the growth that happens when two people really commit to
          the process and show up for the work. When couples lean in, do the homework and stay
          consistent things start to shift. Communication softens, trust rebuilds and the
          relationship starts to feel lighter again.
        </p>
        <p>
          I do have one non-negotiable: couples must commit to at least 8 sessions. This means no
          blocking, no threatening divorce or break up mid-process, and no walking out during
          sessions. When both partners are committed that’s where the real change happens.
        </p>
        <p>
          A common concern people share at the start is the fear that I’ll “take sides” or that me
          and their partner will gang up on them. Let me be clear; that is not how I work. In couples
          therapy or therapy-ish, the couple is the client. It’s not you vs. them It’s about helping
          you rebuild, trust, communication, and partnership together.
        </p>
        <p>
          Just like with all of my services, I’ll be honest with you both, I’ll give homework, and
          I’ll offer reading recommendations or tools as needed.
        </p>
        <p><strong>GUIDELINES FOR COUPLES WORK:</strong></p>
        <ul className="check-list">
          <li>Must commit to a minimum of 8 sessions.</li>
          <li>No active domestic violence.</li>
          <li>Both partners must be willing to participate in the process.</li>
          <li>Must be emotionally regulated enough to stay in session without walking out or ending the session abruptly.</li>
          <li>Both partners are strongly encouraged to maintain their own individual therapy</li>
          <li>Payments can be split into four installments for flexibility</li>
        </ul>
        <p className="rate">Rate: $150 per session</p>
        <Button to={PORTAL_URL}>Request a Consultation</Button>
      </Service>

      <Section theme="white" bg={img('17626127-pexels-olha-ruskykh-5984616.jpg')} overlay={0.8}>
        <div className="container">
          <Reveal>
            <h2 className="upper center" style={{ marginBottom: '3rem' }}>
              HOW it WORKS
            </h2>
          </Reveal>
          <div className="grid-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <h3 className="step-num">{s.n}</h3>
                <h4 className="upper">{s.title}</h4>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
