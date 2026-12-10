import { useState } from 'react';
import { Card, Section } from '@/components/ui';
import { useForm } from '@/hooks/useForm';
import { contactSchema } from '@/lib/validation';
import { sendContactMessage } from '@/lib/contact';
import { ContactForm } from './ContactForm';
import { ContactSuccess } from './ContactSuccess';

const EMPTY = { name: '', email: '', message: '' };

// Parent: owns form state and sending; swaps the form for a thank-you once sent.
export function ContactSection({ email }) {
    const form = useForm({ schema: contactSchema, initialValues: EMPTY });
    const [status, setStatus] = useState({ sending: false, sent: null, error: '' });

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
        <Section id="contact" eyebrow="Contact" title="Let's work together" intro={<>Have a project or role in mind? Send a message or email <a className="font-semibold text-accent dark:text-indigo-400" href={`mailto:${email}`}>{email}</a>.</>}>
            <Card className="max-w-2xl">
                {status.sent
                    ? <ContactSuccess name={status.sent.name} viaEmailApp={status.sent.via === 'mailto'} onReset={reset} />
                    : <ContactForm form={form} onSubmit={send} sending={status.sending} error={status.error} />}
            </Card>
        </Section>
    );
}
