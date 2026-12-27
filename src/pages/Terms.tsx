import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <div className="max-w-2xl mx-auto px-6 py-24">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wide">Legal</p>
          <h1 className="text-3xl font-semibold text-foreground">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: 27 December 2026</p>
        </div>

        <div className="prose-custom space-y-8 text-sm text-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">1. Introduction</h2>
            <p className="text-muted-foreground">
              These Terms of Service ("Terms") govern your use of the TruthScore.ai website,
              Chrome browser extension, and web application (collectively, the "Service") provided
              by TruthScore.ai ("TruthScore", "we", "us", "our"). By creating an account or
              using the Service, you agree to be bound by these Terms.
            </p>
            <p className="text-muted-foreground">
              TruthScore is a trading name of Adaptive Enterprises Ltd, a company registered in
              England and Wales (company number 16328352), whose registered office is at 124 City
              Road, London, EC1V 2NX, United Kingdom. Questions about payments and subscriptions go
              to {" "}
              <a href="mailto:billing@truthscore.ai" className="text-primary hover:underline">
                billing@truthscore.ai
              </a>
              .
            </p>
            <p className="text-muted-foreground">
              If you are browsing this website without creating an account, these Terms do not
              apply to you — no account or agreement is required to view this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">2. Eligibility</h2>
            <p className="text-muted-foreground">
              You must be at least 16 years old to create an account and use the Service. By
              registering, you represent that you meet this age requirement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">3. Account registration</h2>
            <p className="text-muted-foreground">
              To access the Chrome Extension and the App you must register for an account.
              You agree to provide accurate information and keep your credentials secure. You are
              responsible for all activity under your account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">4. The Service</h2>
            <p className="text-muted-foreground">
              TruthScore provides AI-generated reliability scores for online articles. Scores are
              informational only and do not constitute professional advice, fact-checking
              certification, or editorial endorsement. We do not block, censor, or filter any
              content — all scoring is supplementary information to support your own judgement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">5. Subscriptions &amp; billing</h2>
            <p className="text-muted-foreground">
              The Free plan costs nothing and has no payment terms. This section applies when you
              buy a paid plan. At present the only paid plan is Dedicated, at $3 (US dollars) a
              month. If we add another plan or billing period, the price and period shown at
              checkout apply to it and the rest of this section applies as written.
            </p>
            <p className="text-muted-foreground">
              Dedicated is sold to customers whose billing address is in the United Kingdom, the
              United States, Canada, Australia, New Zealand or an English-speaking Caribbean country
              or territory. If you subscribe with a billing address anywhere else, we cancel the
              subscription straight away and refund your payment in full.
            </p>

            <h3 className="text-base font-medium text-foreground">5.1 Billing cycle</h3>
            <p className="text-muted-foreground">
              Dedicated is a monthly subscription. We charge your card when you subscribe, and the
              same amount again on the same day each following month until you cancel. Payments are
              processed by our payment provider, Stripe; we never see or store your full card
              details. Stripe may show the price converted into your local currency; the amount
              shown at checkout is the amount you pay, including any VAT or sales tax we are required
              to charge.
            </p>
            <p className="text-muted-foreground">
              There is no minimum period. The minimum total you pay is one month's payment. No
              notice is needed to cancel. About every six months we will email you a reminder,
              between 14 and 7 days before the payment it is about.
            </p>
            <p className="text-muted-foreground">
              New scores on Dedicated are limited to 20 a day and 100 a calendar month, counted in
              UTC. Articles TruthScore has already scored do not count.
            </p>

            <h3 className="text-base font-medium text-foreground">5.2 Cancelling</h3>
            <p className="text-muted-foreground">
              You can cancel at any time by emailing{" "}
              <a href="mailto:billing@truthscore.ai" className="text-primary hover:underline">
                billing@truthscore.ai
              </a>{" "}
              from the address on your account, or yourself with "Manage subscription" on your{" "}
              <a href="/account/plan" className="text-primary hover:underline">
                account page
              </a>
              , which also lets you update your card and see your invoices. Cancelling stops the
              next payment. You keep
              Dedicated until the end of the month you have already paid for, and then your account
              moves to the Free plan. We do not delete your account or your scoring history when
              you cancel; features that are part of Dedicated only are locked again until you
              resubscribe. Cancel your subscription before deleting your account: we can't delete an
              account while its subscription is active.
            </p>

            <h3 className="text-base font-medium text-foreground">5.3 Refunds</h3>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>
                <span className="text-foreground font-medium">First 14 days</span> — if you ask
                within 14 days of first subscribing, we will refund your first payment in full,
                wherever you live and however much you have used the Service. Your subscription then
                ends straight away.
              </li>
              <li>
                <span className="text-foreground font-medium">After that</span> — monthly payments
                are not refunded, in whole or in part, when you cancel. You keep access until the end
                of the month you paid for.
              </li>
              <li>
                <span className="text-foreground font-medium">When something goes wrong on our
                side</span> — if you are charged in error or charged twice, tell us and we will
                refund the amount affected.
              </li>
              <li>
                <span className="text-foreground font-medium">If we end your subscription</span> —
                if we close the Service or a paid plan, or end your subscription for any reason other
                than your breach of these Terms, we will refund the unused part of the current month.
              </li>
            </ul>
            <p className="text-muted-foreground">
              To ask for a refund, email{" "}
              <a href="mailto:billing@truthscore.ai" className="text-primary hover:underline">
                billing@truthscore.ai
              </a>{" "}
              from the address on your account. Refunds go back to the card you paid with, normally
              within 10 days. Nothing in this section limits any refund you are entitled to by law.
            </p>

            <h3 className="text-base font-medium text-foreground">
              5.4 Your right to cancel in the first 14 days
            </h3>
            <p className="text-muted-foreground">
              You can cancel within 14 days of subscribing, without giving a reason, and get a full
              refund. The period starts on the day you subscribe and ends at the end of the 14th day
              after it (UK time). Using the Service does not lose you this right, and we deduct
              nothing for the days you used. We make the refund within 14 days of you cancelling. If
              you are a consumer in the UK or the European Union, the law gives you this right; we
              offer it to every customer. To use it, email{" "}
              <a href="mailto:billing@truthscore.ai" className="text-primary hover:underline">
                billing@truthscore.ai
              </a>{" "}
              before the period ends. Any clear statement that you want to cancel is enough; please
              send it from the address on your account so we can find it. You can use the model
              withdrawal form below, but you don't have to. The right applies when you first
              subscribe, not to each monthly renewal.
            </p>
            <div className="rounded-md border border-border p-4 space-y-2 text-muted-foreground">
              <p className="text-foreground font-medium">Model withdrawal form</p>
              <p className="italic">(Complete and return this form only if you wish to withdraw from the contract.)</p>
              <p>
                To: Adaptive Enterprises Ltd (trading as TruthScore), 124 City Road, London, EC1V
                2NX, United Kingdom; billing@truthscore.ai
              </p>
              <p>
                I hereby give notice that I withdraw from my contract for the supply of the
                following service: TruthScore Dedicated subscription.
              </p>
              <p>Ordered on: ______________</p>
              <p>Name of consumer: ______________</p>
              <p>Email address on the TruthScore account: ______________</p>
              <p>Address of consumer: ______________</p>
              <p>Signature of consumer (only if this form is sent on paper): ______________</p>
              <p>Date: ______________</p>
            </div>

            <h3 className="text-base font-medium text-foreground">5.5 Price changes</h3>
            <p className="text-muted-foreground">
              We may change the price of a paid plan. We will email you at least 30 days before a
              new price applies to you, and it applies from your first payment after that notice
              period. If you don't want to pay the new price, cancel before that payment and you
              will not be charged it. A price change never affects a month you have already paid
              for.
            </p>

            <h3 className="text-base font-medium text-foreground">5.6 Failed payments</h3>
            <p className="text-muted-foreground">
              If a monthly payment fails, we will email you and try the payment again a few times
              over the following two weeks. You keep Dedicated while we retry. To update your card,
              use "Manage subscription" on your account page, or email us. If the payment still hasn't gone
              through after the last attempt, your subscription ends and your account moves to the
              Free plan. You won't owe us for the unpaid month, and you can subscribe again
              whenever you like.
            </p>

            <h3 className="text-base font-medium text-foreground">5.7 Complaints</h3>
            <p className="text-muted-foreground">
              To complain about a payment, your subscription or the Service, email{" "}
              <a href="mailto:billing@truthscore.ai" className="text-primary hover:underline">
                billing@truthscore.ai
              </a>{" "}
              and tell us what went wrong. We will reply within 30 days. We are not currently a
              member of an alternative dispute resolution scheme. This does not affect your right to
              go to court (section 12).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">6. Acceptable use</h2>
            <p className="text-muted-foreground">You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li>Reverse-engineer, scrape, or systematically extract data from the Service.</li>
              <li>Use the Service to harass, defame, or infringe on the rights of others.</li>
              <li>Attempt to bypass rate limits, authentication, or access controls.</li>
              <li>Redistribute scores or API responses commercially without our written consent.</li>
              <li>Use automated tools to create accounts or generate fraudulent usage.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">7. Intellectual property</h2>
            <p className="text-muted-foreground">
              All content, software, models, and branding associated with TruthScore are our
              property or licensed to us. Your use of the Service does not transfer any
              intellectual property rights to you. You retain ownership of any content you submit
              (e.g. community corrections on Expert plans).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">8. Disclaimer of warranties</h2>
            <p className="text-muted-foreground">
              The Service is provided "as is" and "as available". While we strive for accuracy,
              AI-generated scores may contain errors. We make no warranty that scores are complete,
              accurate, or suitable for any particular purpose. Nothing in these Terms excludes or
              limits liability that cannot be excluded under applicable law (including UK and EU
              consumer protection law).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">9. Limitation of liability</h2>
            <p className="text-muted-foreground">
              To the maximum extent permitted by law, TruthScore's total liability for any claim
              arising from or relating to these Terms or the Service shall not exceed the amount
              you paid us in the 12 months preceding the claim, or £100, whichever is greater. This
              limitation does not apply to liability for death, personal injury, fraud, or any
              liability that cannot be limited under UK or EU law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">10. Termination</h2>
            <p className="text-muted-foreground">
              You may delete your account at any time. If you have a paid subscription, cancel it
              first (see section 5.2). We may suspend or terminate your account if you breach these Terms, with
              reasonable notice where practicable. On termination, your
              right to use the Service ends and we will delete your personal data in accordance with
              our <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">11. Changes to these Terms</h2>
            <p className="text-muted-foreground">
              We may update these Terms from time to time. Material changes will be communicated
              via email or in-app notification at least 30 days before taking effect. Continued use
              of the Service after the effective date constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">12. Governing law &amp; disputes</h2>
            <p className="text-muted-foreground">
              These Terms are governed by the laws of England and Wales. If you are an EU consumer,
              you also benefit from any mandatory provisions of the law of your country of
              residence. Any disputes will be subject to the non-exclusive jurisdiction of the
              courts of England and Wales, without prejudice to your right to bring proceedings in
              your local courts if required by applicable consumer law.
            </p>
            <p className="text-muted-foreground">
              EU residents may also use the European Commission's Online Dispute Resolution
              platform at{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                ec.europa.eu/consumers/odr
              </a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">13. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms, contact us at{" "}
              <a href="mailto:legal@truthscore.ai" className="text-primary hover:underline">
                legal@truthscore.ai
              </a>.
            </p>
          </section>

          <hr className="border-border" />
          <p className="text-xs text-muted-foreground">
            See also: <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;
