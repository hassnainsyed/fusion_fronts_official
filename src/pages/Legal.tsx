import type { ReactNode } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const UPDATED = '15 December 2026';
const link = 'text-primary underline underline-offset-4 hover:no-underline';
const Email = () => <a className={link} href="mailto:fusionfrontsofficial@gmail.com">fusionfrontsofficial@gmail.com</a>;
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className={link} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const LegalPage = ({ title, intro, sections }: { title: string; intro: ReactNode; sections: [string, ReactNode][] }) => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main className="ff-wrap pt-36 pb-24">
      <article className="max-w-3xl mx-auto leading-relaxed text-muted-foreground [&_p+p]:mt-4 [&_ul+p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_strong]:text-foreground">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground">{title}</h1>
        <p className="text-sm mb-8">Last updated: {UPDATED}</p>
        <div>{intro}</div>
        {sections.map(([heading, body]) => (
          <section key={heading} className="mt-10">
            <h2 className="text-2xl font-semibold mb-3 text-foreground">{heading}</h2>
            {body}
          </section>
        ))}
      </article>
    </main>
    <Footer />
  </div>
);

export const Privacy = () => (
  <LegalPage
    title="Privacy Policy"
    intro={<p>This policy explains what personal information FusionFronts ("we", "us") collects through this website, why we collect it, and the choices you have. We are based in Pakistan and work with clients worldwide.</p>}
    sections={[
      ['Information we collect', <>
        <p><strong>Information you give us.</strong> When you use the contact form we receive your name, email address, company name (if you add one) and your message. If you email or call us, we receive your contact details and whatever you choose to share.</p>
        <p><strong>Technical information.</strong> Our hosting provider automatically processes basic request data, such as your IP address, browser type and the pages requested, to deliver the site and keep it secure.</p>
        <p>Please don't send passwords, payment card numbers or other sensitive information through the contact form.</p>
      </>],
      ['How we use it', <ul>
        <li>To reply to your enquiry and prepare proposals</li>
        <li>To deliver and support work you hire us for</li>
        <li>To keep the website secure and working</li>
        <li>To meet legal obligations</li>
      </ul>],
      ['Our legal reasons', <p>Where the law requires a legal basis, we rely on taking steps you ask for before a contract, carrying out a contract, our legitimate interest in answering enquiries and running a secure website, your consent where we ask for it, and legal obligations.</p>],
      ['Cookies and tracking', <p>This website does not set advertising or analytics cookies. If that changes, we will update this policy and ask for consent where required.</p>],
      ['Who we share it with', <>
        <p>We do not sell your personal information. We use these providers to run the site and receive messages:</p>
        <ul>
          <li><strong>Vercel</strong> hosts the website (<Out href="https://vercel.com/legal/privacy-policy">privacy policy</Out>)</li>
          <li><strong>EmailJS</strong> delivers contact form messages (<Out href="https://www.emailjs.com/legal/privacy-policy/">privacy policy</Out>)</li>
          <li><strong>Google</strong> provides our Gmail inbox (<Out href="https://policies.google.com/privacy">privacy policy</Out>)</li>
        </ul>
        <p>We may also share information when the law requires it, or to protect our rights or someone's safety.</p>
      </>],
      ['International transfers', <p>We and our providers may process information in Pakistan and other countries, whose data protection rules may differ from those where you live.</p>],
      ['How long we keep it', <p>We keep enquiries for as long as we need them to respond, manage our relationship with you and meet legal or accounting duties. You can ask us to delete yours sooner.</p>],
      ['Security', <p>We take reasonable steps to protect your information, and the website uses an encrypted (HTTPS) connection. No method of sending or storing data is completely secure, so we cannot guarantee absolute security.</p>],
      ['Your rights', <>
        <p>Depending on where you live, you may have the right to access, correct, delete or receive a copy of your information, to object to or limit its use, and to withdraw consent. Email <Email /> to make a request. We may need to confirm your identity first.</p>
        <p>You may also complain to the data protection authority where you live.</p>
      </>],
      ["Children's privacy", <p>This website is meant for businesses and is not directed at children. If you believe a child has sent us personal information, contact us and we will delete it.</p>],
      ['Changes and contact', <p>We may update this policy and will change the date at the top when we do. Questions? Email <Email /> or call <a className={link} href="tel:+923244494808">+92 324 4494808</a>.</p>],
    ]}
  />
);

export const Terms = () => (
  <LegalPage
    title="Terms and Conditions"
    intro={<p>These terms apply when you use this website. By using it, you agree to them. If you do not agree, please do not use the site.</p>}
    sections={[
      ['Project work', <p>This website describes our services but is not a binding offer. Scope, price, timeline, payment, ownership of the finished work and support are set out in a separate written agreement for each project. If that agreement conflicts with these terms, the agreement applies.</p>],
      ['Using the website', <>
        <p>You agree not to:</p>
        <ul>
          <li>Break the law or infringe anyone's rights</li>
          <li>Send spam, harmful code or false information through the contact form</li>
          <li>Try to gain unauthorised access to the site or disrupt it</li>
        </ul>
      </>],
      ['Our content', <p>The FusionFronts name, logo, text and design on this site belong to us or are used with permission. Project names, third-party logos and open-source software belong to their respective owners. You may view and share links to the site, but may not copy its content for commercial use without our written permission.</p>],
      ['Ideas and messages you send', <p>You keep ownership of anything you send us. You allow us to use it to respond to you and prepare a proposal. If your idea is confidential, ask us for a non-disclosure agreement before sharing the details.</p>],
      ['AI ideas on this site', <p>The AI ideas shown here are general examples, not promises of specific features or results. AI systems can make mistakes, so their output should be reviewed by a person before important decisions.</p>],
      ['Links to other websites', <p>We link to sites we do not control, such as LinkedIn and npm. We are not responsible for their content or privacy practices.</p>],
      ['No warranty', <p>We try to keep this website accurate and available, but provide it "as is" without guarantees that it will always be complete, up to date or free of errors.</p>],
      ['Limit of liability', <p>To the extent the law allows, we are not liable for indirect or consequential losses arising from your use of this website. Nothing in these terms limits liability that cannot legally be limited. Liability for project work is covered by the project agreement.</p>],
      ['Privacy', <p>Our <a className={link} href="/privacy">Privacy Policy</a> explains how we handle personal information.</p>],
      ['Governing law', <p>These terms are governed by the laws of Pakistan, and its courts have jurisdiction over disputes about them. This does not remove any consumer rights you have under the law where you live.</p>],
      ['Changes and contact', <p>We may update these terms and will change the date at the top when we do. Questions? Email <Email />.</p>],
    ]}
  />
);
