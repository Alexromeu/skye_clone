import { Accordion, Button, Reveal, Section } from '../components/ui.jsx';
import { CONSULT_URL, img } from '../site.js';
import ThrizerWidget from '../components/ThrizerWidget.jsx';

const P = ({ children }) => <p>{children}</p>;

const RATES = [
  {
    title: 'What is the session format and rates?',
    body: (
      <>
        <p><strong>Individual Therapy</strong></p>
        <ul>
          <li>Initial intake: 60 minutes, $165</li>
          <li>Ongoing sessions: 50 minutes, $140</li>
        </ul>
        <p><strong>Couples Therapy</strong></p>
        <ul>
          <li>Initial intake: 90 minutes, $250</li>
          <li>Ongoing session: 90 minutes, $220</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Do you accept insurance?',
    body: (
      <>
        <P>Yes, insurance is accepted for individual therapy sessions only for clients located in Texas.</P>
        <P>
          Planted Abroad currently accepts the following insurance plans in Texas: Aetna, Cigna,
          Curative, Optum, United Healthcare, and Quest Behavioral Health.
        </P>
        <P>Couples therapy is private pay only and is not miles through insurance.</P>
        <P>
          Idaho clients are currently self-pay only. Texas clients who do not use one of the
          accepted insurance plans may request documentation for possible out-of-network
          reimbursement, depending on their plan benefits.
        </P>
      </>
    ),
  },
  {
    title: 'What if I can’t afford your rate?',
    body: (
      <>
        <P>
          I understand that therapy is an investment, and I never want cost to be the reason someone
          stops looking for support altogether.
        </P>
        <P>
          Planted Abroad may have a limited number of reduced-rate spots available, but these spots
          are not guaranteed. If my current rate is outside of your budget, you are welcome to ask
          about availability or discuss a session frequency that may feel more manageable.
        </P>
        <P>
          For clients needing a lower-cost option, I also recommend searching directories that allow
          you to filter by sliding scale, insurance, or reduced-fee providers, including Open Path
          Collective, Psychology Today, TherapyDen, Inclusive Therapists, and local university
          counseling clinics. Open Path specifically lists affordable therapy options, and Psychology
          Today and TherapyDen allow clients to search by insurance, cost, and other preferences.
        </P>
        <P>
          Couples therapy is private pay only. Texas individual therapy clients may be able to use
          accepted insurance plans, and clients without accepted insurance may request a superbill
          for possible out-of-network reimbursement.
        </P>
      </>
    ),
  },
  {
    title: 'How can I pay for sessions?',
    body: (
      <>
        <P>Payment is collected electronically through the secure client portal.</P>
        <P>For private pay clients, a card is kept on file and charged according to the practice payment policy.</P>
        <P>
          For insurance clients, payment for copays, coinsurance, or deductibles is handled through
          Headway. Insurance benefits and estimated costs are reviewed through Headway before
          services begin.
        </P>
        <P>
          Payment is due at the time of service unless otherwise stated in writing. Visa,
          Mastercard, American Express, Discover, HSA and FSA are all acceptable forms of payment.
        </P>
      </>
    ),
  },
  {
    title: 'Can I use out-of-network benefits?',
    body: (
      <>
        <P>
          Possibly. If your insurance plan includes out-of-network benefits, that means your
          insurance company may reimburse you for a portion of the sessions you pay for out of
          pocket, even if I am not directly in-network with your plan.
        </P>
        <P>
          For example, you would pay for your session at the time of service, and depending on your
          benefits, your insurance may send reimbursement back to you after the claim is submitted.
        </P>
        <P>
          To make this easier, I use Thrizer, a platform that helps clients check their
          out-of-network benefits and may assist with submitting claims for reimbursement. Instead of
          having to call your insurance company and decode insurance language yourself, you can use
          the benefits verification form below to instantly check whether your plan includes
          out-of-network coverage.
        </P>
        <P>
          Please note that out-of-network reimbursement is not guaranteed and depends on your
          specific insurance plan, deductible, coinsurance, and insurance company rules. The
          verification form can give you a clearer idea of what your benefits may look like before
          starting sessions.
        </P>
        <P>
          Use the benefits verification form below to check your out-of-network benefits and see
          whether you may be reimbursed for some of your out-of-pocket session costs.
        </P>
      </>
    ),
  },
  {
    title: 'What is a superbill?',
    body: (
      <>
        <P>
          A superbill is a detailed receipt that you can submit to your insurance company to request
          possible out-of-network reimbursement.
        </P>
        <P>
          It typically includes information such as the session date, service type, fee paid,
          diagnosis code, and provider information.
        </P>
        <P>
          Superbills do not guarantee reimbursement. Your insurance company decides whether they
          will reimburse you based on your specific plan, deductible, and out-of-network benefits.
        </P>
      </>
    ),
  },
];

const FREQ =
  'Most clients begin with weekly sessions so there is enough consistency to build momentum, understand patterns, and make meaningful progress.';
const LENGTH_1 =
  'The length of therapy depends on your goals, consistency, needs, and the issues we are working on. Some clients come to therapy for short-term support during a specific life transition, while others prefer longer-term therapy to work through deeper patterns, relationships, grief, trauma, burnout, or ongoing stress.';
const LENGTH_2 =
  'We will check in periodically about your progress and whether therapy still feels helpful. The goal is not to keep you in therapy forever. The goal is to help you build insight, skills, confidence, and emotional stability so you can move through life with more clarity and support.';

const SESSION = [
  {
    title: 'What should I expect in the first session?',
    body: (
      <>
        <P>
          Your first session is designed to help us get clear on what brought you in, what you want
          support with, and what kind of care will feel most helpful for you.
        </P>
        <P>
          For therapy clients, the first session is more structured than a typical ongoing session.
          We will review your current concerns, relevant history, goals, symptoms, and what you
          would like to be different in your life or relationships. This session also helps
          determine diagnosis, treatment focus, and whether this is the right clinical fit.
        </P>
        <P>
          For Therapy-ish clients, the first session focuses more on your current season of life,
          adjustment stressors, goals, routines, relationships, identity, and the kind of support you
          are needing while living abroad or navigating transition. Therapy-ish is not therapy and
          does not include diagnosis or clinical treatment, but it does provide structured emotional
          support, reflection, and strategy.
        </P>
        <P>
          You do not need to have everything perfectly organized before the first session. Just come
          ready to be honest about what has been feeling heavy, stuck, confusing, or ready for
          change.
        </P>
      </>
    ),
  },
  {
    title: 'How often are sessions scheduled?',
    body: (
      <>
        <P>{FREQ}</P>
        <P>
          Depending on your needs, goals, and availability, sessions may later move to biweekly once
          things feel more stable or you are in a maintenance phase.
        </P>
        <P>
          For couples therapy, weekly sessions are strongly recommended at the beginning, especially
          when there is ongoing conflict, disconnection, trust concerns, or repeated communication
          breakdowns.
        </P>
        <P>
          Session frequency is discussed during the first session and adjusted as needed based on
          your goals, progress, and clinical needs.
        </P>
      </>
    ),
  },
  {
    title: 'What are typical sessions like?',
    body: (
      <>
        <P>
          Sessions are conversational, collaborative, and focused on what is actually showing up in
          your life. We may process emotions, identify patterns, explore relationship dynamics,
          practice coping skills, work on boundaries, challenge unhelpful thoughts, or talk through
          decisions and life transitions.
        </P>
        <P>
          My style is down-to-earth, honest, and supportive. I am not a “sit silently and nod the
          whole time” therapist, but I am also not here to judge or tell you how to live your life.
          The goal is to help you better understand yourself, feel more grounded, and make choices
          that align with the life you are trying to build.
        </P>
      </>
    ),
  },
  {
    title: 'Will everything I share with you be confidential?',
    body: (
      <>
        <P>
          Yes, therapy is confidential, with a few legal and ethical exceptions. What you share in
          session stays private unless there is a concern related to safety, abuse, neglect, court
          orders, or another situation where I am legally required to take action or disclose
          information.
        </P>
        <P>
          These limits to confidentiality will be reviewed with you during the intake process so you
          understand your rights and what to expect before we begin working together.
        </P>
      </>
    ),
  },
  {
    title: 'Is this practice LGBTQIA+ affirming?',
    body: (
      <>
        <P>
          Yes. This practice is LGBTQIA+ affirming and committed to providing a space where clients
          can show up as their full selves without having to explain, defend, or minimize who they
          are.
        </P>
        <P>
          Therapy should not be a place where you have to wonder whether your identity,
          relationship, family structure, pronouns, or lived experience will be respected. Whether
          you are navigating relationships, grief, identity, family dynamics, life transitions, or
          the everyday stress of being human, you deserve support that feels safe, grounded, and
          affirming.
        </P>
        <P>
          My approach is down-to-earth, respectful, and collaborative. I do not believe in making
          assumptions about your life, your relationships, or what healing should look like for you.
          The goal is to create a space where you feel seen, respected, and supported without the
          fluff or judgment.
        </P>
      </>
    ),
  },
  {
    title: 'What is your cancellation policy?',
    body: (
      <>
        <P>
          Sessions require at least 48 hours’ notice to cancel or reschedule. Late cancellations and
          missed sessions are subject to the full cancellation fee.
        </P>
        <P>
          This policy applies to both private-pay and insurance clients. Insurance does not cover
          missed sessions or late cancellation fees, so clients are responsible for paying the fee
          out of pocket. Clients cannot be seen for another session until the outstanding
          cancellation fee is paid.
        </P>
        <P>
          One late cancellation fee may be waived as a one-time courtesy. Emergency situations may
          also be considered for a waiver, with documentation, at my discretion.
        </P>
      </>
    ),
  },
  {
    title: 'How long will therapy last?',
    body: (
      <>
        <P>{LENGTH_1}</P>
        <P>{LENGTH_2}</P>
      </>
    ),
  },
  {
    title: 'How will our time in therapy end?',
    body: (
      <>
        <P>
          Therapy usually ends through a planned closing process. When you feel ready, we will talk
          about your progress, review what has changed, identify what tools and insights you want to
          carry forward, and discuss any concerns about ending therapy.
        </P>
        <P>
          Sometimes clients take a break, move to less frequent sessions, or return later when a new
          life season brings up something different. Ending therapy does not have to feel abrupt or
          awkward. Ideally, it is a thoughtful transition that honors the work you have done
        </P>
      </>
    ),
  },
  {
    title: 'Do you work with children or adolescents?',
    body: (
      <>
        <P>
          No. I currently work with adults only. My practice focuses on adult clients navigating
          concerns such as relationships, grief, life transitions, stress, burnout, anxiety, identity
          shifts, and emotional wellness.
        </P>
        <P>
          For children or adolescents, I recommend seeking a therapist who specializes in child,
          teen, or family therapy.
        </P>
      </>
    ),
  },
];

const MISC = [
  {
    title: 'What is the difference between therapy and therapy-ish',
    body: (
      <>
        <P>
          Therapy is a licensed mental health service. It may include clinical assessment,
          diagnosis, treatment planning, psychotherapy interventions, crisis assessment, and formal
          mental health documentation. Because therapy is regulated by licensing laws, it generally
          can only be provided when you are physically located in a state or jurisdiction where I am
          legally authorized to practice.
        </P>
        <P>
          For this practice, traditional therapy services are available to clients who are
          physically located in Texas or Idaho at the time of session.
        </P>
        <P>Therapy-ish is different.</P>
        <P>
          Therapy-ish is a non-clinical, coaching-style support service for adults who are outside of
          Texas or Idaho, including Americans living abroad, expats, digital nomads, frequent
          travelers, globally mobile adults, and people who want grounded emotional support but are
          not seeking formal mental health treatment.
        </P>
        <P>
          It may feel therapeutic because we are still talking about real life, emotions,
          relationships, identity, stress, loneliness, routines, culture shock, major transitions,
          and the emotional side of building a life that looks different from what you expected.
          However, Therapy-ish is not therapy.
        </P>
        <P>
          Therapy-ish does not include diagnosis, clinical treatment, crisis care, insurance billing,
          formal therapy records, or mental health treatment planning. Instead, it gives you a
          supportive space to process what you are experiencing, build insight, strengthen coping
          tools, and create more emotional stability while navigating life outside of your usual
          support system.
        </P>
        <P>
          A simple way to think about it is this: therapy is clinical mental health treatment.
          Therapy-ish is structured emotional support for real life, especially when traditional
          therapy is not available through this practice because of location.
        </P>
        <P>
          Therapy-ish is somewhat similar to coaching because it focuses on support, reflection,
          adjustment, goals, coping skills, and forward movement. But it is not the same as working
          with a random life coach who took a weekend certification and started giving advice on the
          internet.
        </P>
        <P>
          As a trained and licensed therapist, I bring years of clinical education, professional
          experience, and therapeutic skill into the way I support you. That means I can use my
          knowledge of emotional regulation, communication patterns, attachment, boundaries, grief,
          stress, coping skills, identity development, relationship dynamics, and life transitions to
          help you think through what is happening in a deeper and more informed way.
        </P>
        <P>
          So while Therapy-ish is not therapy, it is still thoughtful, structured, emotionally
          intelligent support provided by someone with actual clinical training.
        </P>
        <P>
          Therapy-ish may be a good fit if you are functioning day to day, but feeling emotionally
          stretched, lonely, homesick, overwhelmed, disconnected, uncertain, or in transition. You
          may not need formal mental health treatment, but you may still want more than
          surface-level advice, motivational quotes, or generic “just journal about it” support.
        </P>
        <P>Therapy-ish gives you a place to be honest about what life really feels like right now.</P>
      </>
    ),
  },
  {
    title: 'Where is therapy-ish available?',
    body: <P>Therapy-ish is available worldwide via secure tele-health platform.</P>,
  },
  {
    title: 'Who can you provide traditional therapy for?',
    body: (
      <P>
        I am independently licensed to provide therapy in Texas and Idaho. Which means that I can
        provide therapy to clients who are located in Texas or Idaho at the time of the session.
      </P>
    ),
  },
  {
    title: 'Do I have to attend therapy or therapy-ish every week?',
    body: (
      <>
        <P>Not necessarily, but consistency matters.</P>
        <P>
          For traditional therapy, many clients start with weekly sessions, especially if they are
          feeling overwhelmed, navigating a major life transition, working through relationship
          concerns, managing grief, or wanting to build momentum. Weekly sessions give us enough
          consistency to understand patterns, practice new skills, and actually make progress instead
          of spending every session catching up.
        </P>
        <P>
          Some clients may move to biweekly sessions once things feel more stable or once they have
          made progress toward their goals. We can discuss what makes the most sense based on your
          needs, schedule, goals, and what feels clinically appropriate.
        </P>
        <P>
          For Therapy-ish, weekly sessions are not always required. Some people prefer weekly support
          while adjusting to life abroad, navigating loneliness, rebuilding routines, or working
          through a major transition. Others may prefer biweekly or occasional check-ins for
          reflection, accountability, and grounded emotional support.
        </P>
        <P>
          That said, sporadic sessions can make it harder to build rhythm and progress. Whether we
          are doing therapy or Therapy-ish, the goal is to create a schedule that feels supportive,
          realistic, and useful.
        </P>
        <P>
          You do not have to commit to therapy forever. But showing up consistently gives the work a
          better chance to actually work.
        </P>
      </>
    ),
  },
  {
    title: 'What is Phenomenal U PLLC',
    body: (
      <>
        <P>
          Phenomenal U PLLC is the legal business name of the practice. The practice now operates
          under the brand name Planted Abroad, which means you may see both names used in different
          places.
        </P>
        <P>
          Think of it this way: Phenomenal U PLLC is the official legal entity, and Planted Abroad is
          the client-facing brand.
        </P>
        <P>
          This means billing, insurance paperwork, business documentation, consent forms, or legal
          documents may reference Phenomenal U PLLC, while the website, marketing, and therapy
          experience may use Planted Abroad.
        </P>
        <P>
          The care, provider, and practice remain the same. The brand name simply reflects the
          direction of the practice and the type of support offered: grounded, real-life therapy and
          Therapy-ish support for adults navigating relationships, grief, life transitions, identity
          shifts, and major changes at home or abroad.
        </P>
      </>
    ),
  },
  {
    title: 'Who’s your NFL team?',
    body: <P>The Jacksonville Jaguars!</P>,
  },
  {
    title: 'Are there any clients you don’t work with?',
    body: (
      <>
        <P>
          Yes. To make sure clients receive the most appropriate care, there are some situations
          that may be outside the scope of this practice.
        </P>
        <P>
          I currently work with adults only and do not provide therapy for children or adolescents. I
          also may not be the best fit for clients who are currently needing a higher level of care,
          such as intensive outpatient treatment, inpatient care, detox, crisis services, or frequent
          emergency support.
        </P>
        <P>
          This practice may not be appropriate if you are experiencing active suicidal intent,
          thoughts of harming someone else, severe substance use concerns, active psychosis,
          untreated severe mental health symptoms, or safety concerns that require immediate or
          in-person support.
        </P>
        <P>
          For Therapy-ish, I do not provide diagnosis, clinical treatment, crisis care, insurance
          billing, formal therapy records, or mental health documentation. Therapy-ish is not a
          replacement for therapy, psychiatric care, emergency services, or local mental health
          support.
        </P>
        <P>
          I also may not be the right fit for clients who are looking for a therapist to simply tell
          them what to do, “fix” someone else, attend inconsistently, avoid doing the work outside of
          session, or use therapy only as a place to vent without wanting reflection,
          accountability, or growth.
        </P>
        <P>
          My practice is best suited for adults who want grounded, honest, collaborative support and
          are willing to engage in the process both inside and outside of session.
        </P>
        <P>I don’t work with couples who are experiencing domestic violence in their relationship</P>
        <P>
          Other than this, I do see most clients but it’s about more than my criteria. It’s also
          about best fit. We can use the free consultation process to determine if this is a good fit
          for both of us. No strings attached!
        </P>
      </>
    ),
  },
];

function FaqGroup({ id, title, items, children }) {
  return (
    <Section theme="white" id={id}>
      <div className="container grid-sidebar">
        <Reveal>
          <img src={img('a6ad25af-Untitled-design.png')} alt="" style={{ width: 110, marginBottom: '1rem' }} />
          <h3>{title}</h3>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion items={items} />
          {children}
        </Reveal>
      </div>
    </Section>
  );
}

export default function Faqs() {
  return (
    <>
      <Section theme="white">
        <div className="container grid-2">
          <Reveal>
            <img
              className="arch"
              src={img('9db996dd-IMG_0300.jpg')}
              alt=""
              style={{ width: '100%', maxWidth: 520, aspectRatio: '4 / 5', objectFit: 'cover', margin: '0 auto' }}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <h2>Frequently Asked Questions</h2>
            <p>
              Below you will find several frequently asked questions from new clients including
              insurance, scheduling/cancellation policies, and getting started with therapy. If you
              don’t see an answer to your question below feel free to text, email or request a
              consultation.
            </p>
            <p>
              Before you jump in I want to acknowledge that pursuing support can feel vulnerable at
              first — especially in a culture where mental health is still misunderstood or
              stigmatized. Reaching out for help does not mean that something is wrong with you. It
              means that you are brave, self-aware and introspective.
            </p>
            <p>
              Everyone deserves support and in this space every part of you is welcome exactly how
              you are.
            </p>
            <div className="btn-row">
              <Button to={CONSULT_URL}>Request a Consultation</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="light-bold" bg={img('88bd0f30-Untitled-design-7.png')}>
        <div style={{ height: 60 }} />
      </Section>

      <Section theme="bright">
        <Reveal className="container center">
          <h4>SKIP TO:</h4>
          <div className="skip-links">
            <a href="#rates">INSURANCE, RATES &amp; FEES</a>
            <a href="#session">SESSION INFORMATION</a>
            <a href="#miscellaneous">MISC &amp; MORE</a>
          </div>
        </Reveal>
      </Section>

      <Section theme="white">
        <div className="container grid-sidebar">
          <Reveal>
            <h3>In a crisis or an emergency?</h3>
          </Reveal>
          <Reveal delay={0.1} className="crisis-box">
            <p>
              If you are experiencing a life-threatening emergency, please call 911, call or text 988
              for the Suicide &amp; Crisis Lifeline, or go to your nearest emergency room. The 988
              Lifeline provides 24/7 support for people experiencing suicidal thoughts, emotional
              distress, mental health concerns, or substance-use related crisis.
            </p>
            <h4>You can also contact:</h4>
            <p>
              <strong>Texas Local Mental Health Crisis Line</strong>
              Texas Health and Human Services recommends contacting your Local Mental Health
              Authority crisis hotline for mental health crisis support in your country. Crisis lines
              are available 24/7 and can connect you to local resources.
            </p>
            <p>
              Find your local crisis line line:{' '}
              <a href="https://www.hhs.texas.gov/services/mental-health-substance-use/mental-health-crisis-services" target="_blank" rel="noreferrer">
                Texas HHS Mental Health Crisis Services
              </a>
            </p>
            <p>
              <strong>Crisis Text Line</strong>
              Text HOME to 741741
              <br />
              Free, 24/7 crisis support by text.
            </p>
            <p>
              <strong>The Crisis Hotline Idaho</strong>
              Local 24/7 hotline: 208-788-3596
              <br />
              Bilingual support: 208-578-4114
            </p>
            <h4>Additional 24/7 Hotlines:</h4>
            <p>
              <strong>National Suicide &amp; Crisis Lifeline:</strong>
              Call or text 988
              <br />
              Chat online:{' '}
              <a href="https://988lifeline.org/chat" target="_blank" rel="noreferrer">
                988lifeline.org/chat
              </a>
            </p>
            <p>
              <strong>National Domestic Violence Hotline:</strong>
              1-800-799-SAFE (7233)
              <br />
              24/7 confidential support.
            </p>
            <p>
              <strong>Sexual Assault Hotline, RAINN:</strong>
              1-800-656-HOPE (4673)
              <br />
              Also listed by the Texas Association Against Sexual Assault as a national 24/7 sexual
              assault hotline.
            </p>
            <p>
              <strong>Eating Disorder Support:</strong>
              1-800-931-2237
              <br />
              For eating disorder support and resources.
            </p>
            <p>The LGBT National Hotline: (888) 843-4564</p>
            <p style={{ margin: 0 }}>Trans Lifeline: (877) 565-8860</p>
          </Reveal>
        </div>
      </Section>

      <FaqGroup id="rates" title="Rates, Fees, and Insurance" items={RATES}>
        {/* Live site: Thrizer benefits form right after "What is a superbill?" */}
        <ThrizerWidget />
      </FaqGroup>
      <FaqGroup id="session" title="Session Information" items={SESSION} />
      <FaqGroup id="miscellaneous" title="Miscellaneous and More" items={MISC} />

      <Section theme="light">
        <div className="container grid-2">
          <Reveal className="center">
            <img src={img('ff6e4f11-Untitled-design-4.png')} alt="" style={{ width: 100, margin: '0 auto 1.5rem' }} />
            <p className="quote">“I feel happier just for being myself and letting others be themselves"</p>
            <p className="quote-cite">-Carl Rogers</p>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              className="rounded"
              src={img('91ece508-1-8.jpg')}
              alt=""
              style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }}
            />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
