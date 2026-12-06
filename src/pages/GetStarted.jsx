import { Reveal, Section } from '../components/ui.jsx';
import SimplePracticeButton from '../components/SimplePracticeWidget.jsx';
import { img } from '../site.js';

export default function GetStarted() {
  return (
    <Section theme="black" bg="/back_ground.jpeg" overlay={0.72} bgPosition="50% 65%">
      <div className="container grid-2 min-h-screen">
        <Reveal>
          <h2 className="upper hero-title">LET’S TALK ABOUT WHAT you NEED</h2>
          <p className="large">
            There’s no pressure and no commitment here. Just a space to see if this feels like the
            right support for you.
          </p>
          <div className="btn-row">
            <SimplePracticeButton>Request Appointment</SimplePracticeButton>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <img
            className="arch"
            src={img('5990d867-IMG_0300.jpg')}
            alt=""
            style={{ width: '100%', maxWidth: 520, aspectRatio: '4 / 5', objectFit: 'cover', margin: '0 auto' }}
          />
        </Reveal>
      </div>
    </Section>
  );
}
