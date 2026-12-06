import { Button, Deco, Reveal, Section } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';

const LOOKS_LIKE = [
  {
    icon: 'bf0bd8b0-IMG_0322.png',
    title: 'Understanding your grief story',
    text: 'Making sense of your loss and how it’s showing up emotionally, mentally and physically',
  },
  {
    icon: 'b63752db-IMG_0322.png',
    title: 'Navigating anticipatory grief',
    text: 'Coping with the weight of “what’s coming” when a loss hasn’t fully happened yet',
  },
  {
    icon: 'aaac5367-IMG_0322.png',
    title: 'Naming what was lost',
    text: 'Acknowledging both obvious and invisible losses, including identity, relationships, and future plans',
  },
  {
    icon: '1d44080e-IMG_0322.png',
    title: 'Staying connected without staying stuck',
    text: 'Finding ways to hold onto what mattered while still allowing yourself to move forward',
  },
  {
    icon: '078aca5f-IMG_0322.png',
    title: 'Processing complex emotions',
    text: 'Working through guilt, anger, numbness, or mixed feelings that don’t always make sense',
  },
  {
    icon: 'f977aea5-IMG_0322.png',
    title: 'Learning how to function again',
    text: 'Building routines, emotional regulation, and small steps toward feeling like yourself again',
  },
];

const NOT_DEATH = [
  'Breakups, divorce, or relationships that slowly changed',
  'Infertility and the loss of the future you pictured',
  'Career paths or plans that didn’t work out',
  'Changes in identity, like moving or outgrowing who you used to be',
  'Loss of safety, stability, or trust after hard experiences',
  'Anticipatory grief, like bracing for a loss before it happens',
];

export default function Grief() {
  return (
    <>
      <Section theme="black" bg={img('2f87d5a1-pexels-ivan-s-6788756.jpg')} overlay={0.62}>
        <div className="container min-h-screen">
          <Reveal className="narrow center">
            <h1 className="hero-title">
              For the losses that changed your <br />
              life
            </h1>
            <div className="btn-row center">
              <Button to={CONSULT_URL}>Healing Begins Here</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <div className="container grid-2">
          <Reveal className="rel">
            <h1>Losing someone you love can shift everything.</h1>
            <img src={img('84ef22e0-Asset-28.png')} alt="" style={{ width: 140 }} />
            <div className="rel" style={{ marginTop: '1.5rem' }}>
              <img
                className="rounded"
                src={img('b622633d-pexels-alex-green-5699761.jpg')}
                alt=""
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
              <Deco
                src={img('ec96e9ac-Asset-20.png')}
                style={{ right: '-4%', bottom: '-8%', width: 120 }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="large">
              Not just emotionally, but in the quiet, everyday ways no one really prepares you for.
            </p>
            <p>The way your phone feels when you realize you won’t see their name pop up again.</p>
            <p>The moments you instinctively think to tell them something.</p>
            <p>The holidays that feel different.</p>
            <p>The silence where there used to be connection.</p>
            <p className="large">Grief after death is not just about missing the person.</p>
            <p>
              It can also be about adjusting to a life that now looks completely different without
              them in it.
            </p>
            <img src={img('76ae2ee2-Untitled-design-5.png')} alt="" style={{ width: 110 }} />
          </Reveal>
        </div>
      </Section>

      <Section theme="light">
        <div className="container grid-2">
          <Reveal>
            <img
              className="rounded"
              src={img('546be71b-pexels-nicola-barts-7927335.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
          <Reveal delay={0.15} className="rel">
            <img
              className="rounded"
              src={img('ced27041-pexels-liza-summer-6383188.jpg')}
              alt=""
              style={{ width: '70%', aspectRatio: '4 / 3', objectFit: 'cover', marginBottom: '1.5rem' }}
            />
            <Deco
              src={img('3e8e0acb-Untitled-design-5.png')}
              style={{ left: '-12%', top: '30%', width: 110, zIndex: -1 }}
            />
            <p className="large">
              Everyone’s reaction to loss is different. So many factors contribute to how you
              experience grief including your relationship to the person, your culture or
              spirituality and how they died.
            </p>
            <p>
              Although the five stages of grief are popularly shown grief does not follow a
              predictable path. Typically grief does decrease as time passes but there is no way to
              measure how long that will or should take.
            </p>
            <img
              className="circle"
              src={img('764366ed-pexels-ron-lach-8071309.jpg')}
              alt=""
              style={{ width: 220, marginTop: '1.5rem' }}
            />
          </Reveal>
        </div>
      </Section>

      <Section theme="white">
        <Deco src={img('1ba7bcca-IMG_0348.png')} className="hide-mobile" style={{ right: 0, top: 0, width: '30%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
        <div className="container rel" style={{ maxWidth: 900, marginLeft: 0 }}>
          <Reveal>
            <h1>Grief is not always tied to death</h1>
            <h4>
              Grief gets talked about like it only belongs to death, but honestly, it shows up in so
              many other parts of life too, and it can hit just as hard:
            </h4>
            <ul className="check-list">
              {NOT_DEATH.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section theme="light">
        <div className="container">
          <Reveal>
            <h1 className="center" style={{ marginBottom: '3rem' }}>
              What Grief Therapy Can Look Like
            </h1>
          </Reveal>
          <div className="grid-3" style={{ rowGap: '3.5rem' }}>
            {LOOKS_LIKE.map((l, i) => (
              <Reveal key={l.title} className="icon-card" delay={(i % 3) * 0.1}>
                <img src={img(l.icon)} alt="" />
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="btn-row center" style={{ marginTop: '3rem' }}>
            <Button to={CONSULT_URL}>Begin Healing</Button>
          </div>
        </div>
      </Section>

      <Section theme="dark">
        <Reveal className="container narrow center">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <img src={img('cd3d7ed4-Untitled-design-4.png')} alt="" style={{ width: 100 }} />
            <img src={img('ba52b226-Asset-31.png')} alt="" style={{ width: 100 }} />
          </div>
          <p className="quote">
            “Grief is not a disorder, a disease, or a sign of weakness. It is an emotional, spiritual
            and physical necessity, the price you pay for love. The only cure for grief is to grieve”
            — Earl Grollman
          </p>
        </Reveal>
      </Section>

      <Section theme="white">
        <Deco src={img('de77c0d9-IMG_0325.png')} style={{ inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18 }} />
        <Reveal className="container center rel">
          <p className="large">Member, Hospice Foundation of America</p>
        </Reveal>
      </Section>
    </>
  );
}
