import { Button, Deco, Reveal, Section } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';

const MAYBE = [
  'Starting over after a breakup or divorce',
  'Burned out and questioning your career',
  'Adjusting to motherhood or fatherhood, relocation, or a major identity shift',
  'Feeling disconnected from yourself after years of survival mode',
  'Moving through uncertainty or “what am I even doing with my life?” thoughts',
  'Functioning on the outside while internally feeling exhausted, numb, anxious, or stuck',
];

export default function LifeTransitions() {
  return (
    <>
      <Section theme="white-bold">
        <div className="container grid-2">
          <Reveal style={{ position: 'relative' }}>
            <img
              className="arch"
              src={img('2e417db2-pexels-freestockpro-9260443.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
            <Deco src={img('1219c55f-Untitled-design-46.png')} style={{ right: '-10%', top: '-6%', width: '45%' }} />
            <Deco src={img('24eda7b1-Untitled-design-5.png')} style={{ left: '-6%', bottom: '-4%', width: '28%' }} />
          </Reveal>
          <Reveal delay={0.15} className="rel">
            <h1 className="hero-title">Life Transitions Therapy</h1>
            <img src={img('2ed6af97-IMG_0331.png')} alt="" style={{ width: 70, margin: '0 0 1.5rem' }} />
            <h2>Real support for real life changes.</h2>
            <p className="large">Sometimes life changes because you chose it.</p>
            <p className="large">Sometimes life changes because it chose you.</p>
            <div className="btn-row">
              <Button to={CONSULT_URL}>GET STARTED</Button>
            </div>
          </Reveal>
        </div>
        <Deco src={img('f97776b4-IMG_0337.png')} className="hide-mobile" style={{ right: '3%', bottom: '4%', width: 140 }} />
      </Section>

      <Section theme="black-bold">
        <Deco src={img('d0372ad4-IMG_0348.png')} style={{ inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }} />
        <div className="container grid-2 align-start rel">
          <Reveal>
            <h3>You’re trying to hold it together while your brain runs tabs in the background.</h3>
            <p>You don’t need a therapist who talks like a textbook.</p>
            <p>And you probably don’t need more generic self-care advice either.</p>
            <p>
              You need someone who actually gets the pressure of trying to be an adult in this
              post-CoVID world while still carrying the emotional weight of everything else too.
            </p>
            <p className="large">That’s where I come in.</p>
            <img src={img('76b0c14f-IMG_0331.png')} alt="" style={{ width: 60 }} />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="large">Maybe you’re:</p>
            <ul className="check-list">
              {MAYBE.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <img src={img('215347c4-IMG_0333.png')} alt="" style={{ width: 110, marginTop: '1rem' }} />
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <div className="container grid-2">
          <Reveal>
            <h2>
              Life Transition Therapy for Adults Who Are Tired of Pretending They Have It All
              Together
            </h2>
            <p className="large">
              I work with adults who are navigating major life changes and want therapy that feels
              real, collaborative, and actually helpful.
            </p>
            <p>
              This is not therapy where you just vent for an hour and leave wondering what the point
              was. We focus on what is happening, how it is adhering you, what patterns keep showing
              up, and what needs to shift so you can feel more grounded in your life again.
            </p>
            <p>
              Therapy with me is down-to-earth, emotionally honest, and practical. We can go deep
              without making it weird. We can talk about hard things without pretending everything
              can be fixed role a gratitude journal and deep breathing.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="rel">
            <Deco src={img('24955af3-IMG_0339.png')} style={{ left: '-6%', top: '-4%', width: 110, zIndex: 2 }} />
            <img
              className="rounded"
              src={img('600a82fe-1-27.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
        </div>
      </Section>

      <Section theme="black">
        <Reveal className="container center">
          <h3>Common Reasons Clients Reach Out</h3>
          <div className="icon-row">
            {['1e3f00ef-IMG_0377.png', '7fd0fa1e-IMG_0372.png', 'df4ed706-IMG_0375.png', '1f075b3d-IMG_0374.png', 'fbe17025-IMG_0373.png'].map((f) => (
              <img key={f} src={img(f)} alt="" />
            ))}
          </div>
        </Reveal>
      </Section>
    </>
  );
}
