import { Button, Deco, Reveal, Section } from '../components/ui.jsx';
import { PORTAL_URL, img } from '../site.js';

export default function About() {
  return (
    <>
      <Section theme="white">
        <div className="container grid-2">
          <Reveal>
            <h2>Online Couples, Grief and Life Transitions Therapy for Clients in Texas and Idaho</h2>
            <h3>About Skye Glover, LPC, Your No Fluff Therapist</h3>
          </Reveal>
          <Reveal delay={0.15} style={{ position: 'relative' }}>
            <img
              className="arch"
              src={img('e0a01838-IMG_0300.jpeg')}
              alt="Skye Glover, LPC"
              style={{ width: '100%', maxWidth: 520, margin: '0 auto', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
        </div>
      </Section>
      <Section theme="white" bg={img('197fe098-IMG_0325.png')}>
        <div style={{ height: 40 }} />
      </Section>

      <Section theme="white-bold" bg={img('1eaca8bd-IMG_0342.png')}>
        <Deco src={img('e29a796c-IMG_0331.png')} className="hide-mobile" style={{ left: '6%', top: '12%', width: 90 }} />
        <Deco src={img('4238b6d0-IMG_0341.png')} className="hide-mobile" style={{ left: '3%', top: '32%', width: 140 }} />
        <div className="container narrow">
          <Reveal>
            <h2>hey and welcome! If you’re reading this….</h2>
            <p>
              …you’re probably doing some research into finding a therapist or coach. You’ve likely
              read countless profiles that promise a safe, non judgmental environment where you can
              grow into your best self, right? Well all of that is true here too, but let’s talk
              about what you really need to know: how I work.
            </p>
            <p>
              To put it simply, I believe we are travelers on this journey. I’m not your guide,
              provider or healer and you’re not my client, user, or patient in a passive sense. We’re
              both learning from each other. That said, I know the expectation is still that I share
              my knowledge and help you reach your destination by leaning on my education and
              training.
            </p>
            <div className="btn-row" style={{ alignItems: 'center' }}>
              <img src={img('74fc3d29-IMG_0334.png')} alt="" style={{ width: 90 }} />
              <Button to={PORTAL_URL}>Request a Consultation</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="light-bold">
        <div className="container grid-2 align-start">
          <Reveal>
            <img
              className="rounded"
              src={img('17644412-unsplash-image-U2H4Br0_NLs.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
            <p className="quote" style={{ marginTop: '2rem' }}>
              "The therapist must be real. If you hide behind technique, the patient will also hide."
              -Irvin D. Yalom
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="upper">HERE’S how I APPROACH that…</h2>
            <p>
              First, I’m very honest with my clients. If you’re doing something that isn’t helping
              you or is getting in the way of the goals you’ve set, I’m going to tell you. Most of my
              clients appreciate that I “keep it real” and find the gentle nudge helpful.
            </p>
            <p>
              Second, even though I’m pretty good at what I do, there’s no way 50 minutes a week will
              give you everything you need. That’s why I often assign homework (not every
              session…don’t worry, this isn’t school), and I will absolutely reassign homework for my
              naughty clients who try to skip out. We collaborate on what will actually be most
              beneficial for you.
            </p>
            <p>
              Lastly, I encourage my clients to read. Yes, you read that right, not just breathe or
              journal, but also read. Throughout the therapy, or therapy -ish process, I suggest books
              with easy action steps tied directly to your goals, or sometimes ones that help spark a
              mindset shift.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section theme="black" bg={img('17626127-pexels-emre-can-acer-2079249.jpg')} overlay={0.72}>
        <Reveal className="container narrow center min-h-half">
          <h4 className="upper" style={{ fontSize: 'var(--h3)', margin: '4rem 0' }}>
            EMPOWERING MANY individuals AND couples TO BREAK OLD PATTERNS, COMMUNICATE WITH clarity
            AND BUILD RELATIONSHIPS THEY CAN finally FEEL AT HOME IN.
          </h4>
        </Reveal>
      </Section>
    </>
  );
}
