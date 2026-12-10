import { useState } from 'react';
import { Button, Card, Container } from '@/components/ui';
import { useForm } from '@/hooks/useForm';
import { contactSchema } from '@/lib/validation';
import { sendContactMessage } from '@/lib/contact';
import { ContactForm } from './ContactForm';
import { ContactSuccess } from './ContactSuccess';

const EMPTY = { name: '', email: '', message: '' };

// Parent: owns form state and sending; swaps the form for a thank-you once sent.
export function ContactSection({ profile }) {
    const form = useForm({ schema: contactSchema, initialValues: EMPTY });
    const [status, setStatus] = useState({ sending: false, sent: null, error: '' });
    const linkFor = (icon) => profile.socials.find((s) => s.icon === icon)?.href;

    const send = async (values) => {
        setStatus({ sending: true, sent: null, error: '' });
        try {
            const { via } = await sendContactMessage(values);
            setStatus({ sending: false, sent: { name: values.name, via }, error: '' });
        } catch (err) {
            setStatus({ sending: false, sent: null, error: err.message });
        }
    };
    const reset = () => { form.reset(); setStatus({ sending: false, sent: null, error: '' }); };

    return (
        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20">
            <Container className="grid gap-12 border-t border-line pt-20 pb-28 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                <div className="flex flex-col items-start gap-7">
                    <span className="font-mono text-sm text-accent">05</span>
                    <h2 id="contact-heading" className="font-display text-[length:clamp(44px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.02em]">Let&apos;s build something.</h2>
                    <p className="max-w-xl text-lg text-body">{profile.contactIntro}</p>
                    <div className="flex flex-wrap gap-3">
                        <Button href={`mailto:${profile.email}`} size="lg">{profile.email}</Button>
                        {linkFor('linkedin') && <Button href={linkFor('linkedin')} size="lg" variant="secondary">LinkedIn ↗</Button>}
                        {linkFor('github') && <Button href={linkFor('github')} size="lg" variant="secondary">GitHub ↗</Button>}
                        <Button to="/resume" size="lg" variant="secondary">View resume →</Button>
                    </div>
                </div>
                <Card className="self-start">
                    {status.sent
                        ? <ContactSuccess name={status.sent.name} viaEmailApp={status.sent.via === 'mailto'} onReset={reset} />
                        : <ContactForm form={form} onSubmit={send} sending={status.sending} error={status.error} />}
                </Card>
            </Container>
        </section>
    );
}
