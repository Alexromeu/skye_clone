import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage.jsx';
import { EMAIL, PHONE } from '../site.js';

export default function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro={
        <p className="large">
          These terms apply to your use of this website. They are written to be read, so here is
          the gist: the Site shares information, it isn’t therapy, and it isn’t for emergencies.
        </p>
      }
    >
      <h2>1. About these terms</h2>
      <p>
        The website at beplantedabroad.com (the “Site”) is run by Phenomenal U PLLC, doing business
        as Planted Abroad, the therapy practice of Skye Glover, LPC, in Dallas, Texas (“we”, “us”).
        By using the Site you agree to these terms and to our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>. If you don’t agree, please don’t use the
        Site.
      </p>

      <h2>2. Information only, not therapy</h2>
      <p>
        Everything on the Site is general information. It is not therapy, counseling, diagnosis or
        medical advice, and it is not a substitute for care from a qualified professional who knows
        your situation.
      </p>
      <p>
        Reading the Site, contacting us, or requesting or having a free consultation does{' '}
        <strong>not</strong> create a therapist–client relationship. That relationship begins only
        after intake is complete and you have signed the practice’s informed-consent and policy
        documents.
      </p>

      <h2>3. Not for emergencies</h2>
      <p className="legal-callout">
        If you are in crisis or your safety is at risk, call 911, call or text 988 (Suicide &amp;
        Crisis Lifeline), or go to the nearest emergency room. Messages sent through the Site, by
        email or by text are not monitored around the clock. More crisis lines are listed on the{' '}
        <Link to="/course">FAQs</Link> page.
      </p>

      <h2>4. Where services are available</h2>
      <ul>
        <li>
          <strong>Therapy</strong> is available only to adults who are physically located in Texas
          or Idaho at the time of each session, where Skye Glover is licensed.
        </li>
        <li>
          <strong>Therapy-ish</strong> is a non-clinical support service available worldwide. It
          is not therapy and does not include diagnosis, clinical treatment, crisis care or
          insurance billing.
        </li>
      </ul>

      <h2>5. Fees, insurance and practice policies</h2>
      <p>
        Rates, accepted insurance, payment and cancellation policies are described on the Site for
        convenience and may change. The documents you sign at intake set the actual terms of
        services. If they conflict with anything on the Site, the signed documents control.
      </p>

      <h2>6. Communication</h2>
      <p>
        Regular email and text messages are not fully secure. Please don’t send detailed clinical
        information that way. Clients should use the secure client portal. We aim to reply within a
        reasonable time but cannot promise immediate responses.
      </p>

      <h2>7. Content and ownership</h2>
      <p>
        The text, logo, design and other original material on the Site belong to Phenomenal U PLLC.
        Some photographs are licensed from third parties. You may view and share pages for your own
        personal, non-commercial use. Please don’t copy, republish or sell the Site’s content
        without written permission.
      </p>

      <h2>8. Using the Site responsibly</h2>
      <p>
        Please don’t use the Site for anything unlawful, try to break into or disrupt it, introduce
        malicious code, or scrape or harvest its content or contact details in bulk.
      </p>

      <h2>9. Other websites and services</h2>
      <p>
        The Site links to and embeds services run by others, such as SimplePractice (booking and
        client portal), Psychology Today, crisis lines and therapy directories. We don’t control
        those services and aren’t responsible for their content or privacy practices. Their own
        terms apply when you use them.
      </p>

      <h2>10. No warranties</h2>
      <p className="legal-caps">
        The Site is provided “as is” and “as available.” To the fullest extent permitted by law, we
        make no warranties of any kind about the Site, express or implied, including that it will
        be accurate, complete, uninterrupted or error-free, or fit for a particular purpose.
      </p>

      <h2>11. Limitation of liability</h2>
      <p className="legal-caps">
        To the fullest extent permitted by law, we are not liable for any indirect, incidental,
        special, consequential or punitive damages arising from your use of the Site, and our total
        liability for any claim about the Site is limited to $100.
      </p>
      <p>
        This section does not limit liability for gross negligence, willful misconduct, fraud, or
        anything else that cannot be limited by law. It applies to use of the website only. It does
        not change any professional duties owed to clients under the practice’s signed agreements
        or under licensing law.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Texas, without regard to its
        conflict-of-law rules. Any dispute about the Site will be brought in the state or federal
        courts located in Dallas County, Texas.
      </p>

      <h2>13. Changes to these terms</h2>
      <p>
        We may update these terms. The new version will be posted here with a new effective date
        and applies from that date. Please check this page from time to time.
      </p>

      <h2>14. General</h2>
      <p>
        If any part of these terms is found unenforceable, the rest stays in effect. These terms
        and the Privacy Policy are the whole agreement about your use of the Site.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or{' '}
        <a href={`tel:${PHONE}`}>{PHONE}</a>.
      </p>
    </LegalPage>
  );
}
