import { Button, Reveal, Section } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';

export default function NotFound() {
  return (
    <Section theme="black" bg={img('1762612713125-pexels-skylar-kang-6044131.jpg')} overlay={0.4}>
      <div className="container min-h-screen">
        <Reveal className="narrow center">
          <h1 className="hero-title">OH no! WE COULDN’T FIND THAT page.</h1>
          <p className="large">Check these pages out instead</p>
          <div className="btn-row center">
            <Button to="/">HOME</Button>
            <Button to={CONSULT_URL}>CONTACT ME</Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
