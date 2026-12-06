import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';
import { EMAIL, PHONE } from '../site.js';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p className="large">
          This policy explains what information this website collects, why, and the choices you
          have. The short version: the site itself doesn’t track you, doesn’t run ads, and doesn’t
          sell anything about you.
        </p>
      }
    >
      <h2>1. Who we are</h2>
      <p>
        Planted Abroad is the client-facing brand of Phenomenal U PLLC, the therapy practice of
        Skye Glover, LPC, based in Dallas, Texas (“we”, “us”). This policy covers the website at
        beplantedabroad.com (the “Site”).
      </p>
      <p>
        Questions about this policy can go to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or{' '}
        <a href={`tel:${PHONE}`}>{PHONE}</a>.
      </p>

      <h2>2. This policy and your health information</h2>
      <p>
        This policy is about the Site. If you become a client, the health information in your
        clinical record is protected by HIPAA and by Texas and Idaho law. How that information is
        used and shared is explained in the separate <strong>Notice of Privacy Practices</strong>{' '}
        you receive during intake through the secure client portal. Where the two differ for
        clinical information, the Notice of Privacy Practices controls.
      </p>

      <h2>3. Information you choose to give us</h2>
      <ul>
        <li>
          <strong>When you contact us</strong> by email, phone or text: your name, contact details
          and whatever you include in your message.
        </li>
        <li>
          <strong>When you request a consultation or appointment</strong>: the forms on this Site
          are provided by SimplePractice, our practice-management and client-portal provider.
          What you enter there is sent to SimplePractice and handled under its privacy policy and
          its HIPAA business associate agreement with us.
        </li>
        <li>
          <strong>When you check your insurance benefits</strong>: the “Check Your Insurance
          Benefits” form on the <Link to="/course">FAQs</Link> page is provided by Thrizer. It asks
          for your name, date of birth, insurance company and member ID, and sends them to Thrizer
          so it can check your out-of-network coverage with your insurer. That information is
          handled under Thrizer’s privacy policy and terms, linked at the bottom of the form.
        </li>
      </ul>
      <p>
        Please don’t send detailed clinical or other sensitive information by regular email or
        text, which are not fully secure. Once you are a client, use the secure client portal.
      </p>

      <h2>4. Information collected automatically</h2>
      <ul>
        <li>
          <strong>No analytics, advertising or tracking by us.</strong> The Site does not use
          Google Analytics, advertising networks, social-media pixels or similar tracking tools.
          The SimplePractice and Thrizer forms embedded on the Site are run by those companies and
          may use their own analytics inside the form.
        </li>
        <li>
          <strong>Server logs.</strong> Like any website, the company that hosts the Site may
          record standard technical information when pages load, such as your IP address, browser
          type, the page requested and the time. This is used to keep the Site running and secure.
        </li>
        <li>
          <strong>Fonts.</strong> The Site’s typefaces are loaded from Google Fonts. To deliver
          them, Google receives your IP address and basic browser information. See Google’s
          privacy policy for how it handles this.
        </li>
      </ul>

      <h2 id="cookies">5. Cookies</h2>
      <p>
        <strong>The Site itself does not set any cookies.</strong> To remember that you have
        dismissed the cookie notice, your browser stores a small note in its own local storage.
        That note stays on your device and is never sent to us.
      </p>
      <p>
        <strong>SimplePractice cookies.</strong> The booking form on the{' '}
        <Link to="/getstarted">Get Started</Link> page, and the consultation form it links to, are
        provided by SimplePractice. When that form loads, SimplePractice may set cookies needed for
        it to work, such as a session cookie, a language preference and a record of your privacy
        choices. These cookies belong to SimplePractice and are covered by its privacy policy. You
        can block or delete them in your browser settings, but the booking form may not work
        without them. You can always reach us by phone or email instead.
      </p>
      <p>
        <strong>Thrizer cookies.</strong> The insurance benefits form on the{' '}
        <Link to="/course">FAQs</Link> page is provided by Thrizer and loads when you scroll to it.
        Thrizer may set cookies and use its own analytics inside the form. These are covered by
        Thrizer’s privacy policy. Blocking them may stop the form from working; you can instead
        ask about your benefits by phone or email.
      </p>

      <h2>6. How we use information</h2>
      <ul>
        <li>To reply to you and schedule consultations or sessions.</li>
        <li>To provide therapy or therapy-ish services if you become a client.</li>
        <li>To handle billing, insurance and out-of-network reimbursement you ask us to help with.</li>
        <li>To keep the Site working and secure, and to meet legal and licensing obligations.</li>
      </ul>
      <p>We do not sell your personal information or share it for advertising.</p>

      <h2>7. Who we share it with</h2>
      <ul>
        <li>
          <strong>Service providers</strong> that help us run the practice, such as SimplePractice
          (scheduling, forms, client portal and payments), Headway (insurance billing for Texas
          clients) and Thrizer (out-of-network benefits checks), and our website host. They may
          use the information only to provide their services to us.
        </li>
        <li>
          <strong>When the law requires it</strong>, for example in response to a court order or to
          protect someone’s safety. The limits of confidentiality for clients are explained during
          intake.
        </li>
      </ul>

      <h2>8. How long we keep it</h2>
      <p>
        We keep messages and contact details only as long as needed to respond and to run the
        practice. Clinical records are kept for the periods required by Texas and Idaho licensing
        rules.
      </p>

      <h2>9. Your choices</h2>
      <p>
        You can ask to see, correct or delete the personal information you have sent us through
        the Site by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Some information, such as
        clinical records, must be kept by law even if you ask us to delete it. Clients have
        additional rights over their health information, described in the Notice of Privacy
        Practices.
      </p>

      <h2>10. Visitors outside the United States</h2>
      <p>
        The practice and its service providers are based in the United States, so information you
        send us is processed there. If you contact us from abroad, for example about therapy-ish
        support for expats, you agree to that transfer.
      </p>

      <h2>11. Children</h2>
      <p>
        The practice works with adults only. The Site is not directed to anyone under 18, and we do
        not knowingly collect information from children.
      </p>

      <h2>12. Security</h2>
      <p>
        The Site is served over an encrypted connection (HTTPS), and client information is kept in
        HIPAA-compliant systems. No method of sending information over the internet is completely
        secure, so we cannot guarantee absolute security.
      </p>

      <h2>13. Changes to this policy</h2>
      <p>
        If we change this policy, we will post the new version here with a new effective date.
        Significant changes will be highlighted on the Site.
      </p>

      <p className="legal-related">
        See also our <Link to="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </LegalPage>
  );
}
