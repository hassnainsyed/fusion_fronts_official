import { useEffect, useState, useRef } from 'react';
import StretchHeading from './StretchHeading';
import { useToast } from '@/hooks/use-toasts';

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [sending, setSending] = useState(false);

  // "Discuss these ideas" in the industries section starts the message for the visitor
  useEffect(() => {
    const onBrief = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      setFormData((prev) => ({ ...prev, message }));
    };
    window.addEventListener('ff:brief', onBrief);
    return () => window.removeEventListener('ff:brief', onBrief);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form || sending) return;
    setSending(true);

    // Loaded only when someone sends a message, to keep the first visit light
    import('@emailjs/browser')
      .then(({ default: emailjs }) => emailjs
      .sendForm('service_xx9zz2h', 'template_ur1u7tv', form, {
        publicKey: 're5xAA-1bG2TAEtJO',
      }))
      .then(
        () => {
          toast({
            title: "Message sent",
            description: "Thank you for reaching out. We'll get back to you within 24 hours.",
          });
          setFormData({ name: '', email: '', company: '', message: '' });
        },
        (error) => {
          console.error("EmailJS:", error);
          toast({
            title: "Failed to Send",
            description: "Please email us at fusionfrontsofficial@gmail.com or call +92 324 4494808 instead.",
            variant: "destructive",
          });
        }
      )
      .finally(() => setSending(false));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="ff-section ff-field-fog">
      <div className="ff-wrap">
        <StretchHeading>Let’s build it</StretchHeading>
        <div className="mt-12 md:mt-20 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-16 lg:gap-24">
          <form ref={formRef} onSubmit={handleSubmit} className="ff-form">
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
              <label>
                Your name
                <input id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} />
              </label>
              <label>
                Email
                <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange} />
              </label>
            </div>
            <label>
              Company (optional)
              <input id="company" name="company" type="text" autoComplete="organization" value={formData.company} onChange={handleChange} />
            </label>
            <label>
              What do you want to build?
              <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange} />
            </label>
            <button type="submit" disabled={sending} className="ff-btn ff-btn-blue">
              {sending ? 'Sending...' : 'Send message'}
            </button>
          </form>
          <address className="not-italic text-lg space-y-8">
            <p>
              Email<br />
              <a className="ff-contact-link" href="mailto:fusionfrontsofficial@gmail.com">fusionfrontsofficial<wbr />@gmail.com</a>
            </p>
            <p>
              Phone<br />
              <a className="ff-contact-link" href="tel:+923244494808">+92 324 4494808</a>
            </p>
            <p>We reply within 24 hours and work remotely with clients worldwide.</p>
          </address>
        </div>
      </div>
    </section>
  );
};

export default Contact;
