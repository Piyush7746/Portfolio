import { profile } from '@/data/profile';

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

/**
 * Sends a contact message. With VITE_CONTACT_ENDPOINT set, POSTs JSON to it
 * (Formspree, Getform, a serverless function…). Otherwise opens the visitor's
 * email app with the message filled in.
 */
export async function sendContactMessage({ name, email, message }) {
    if (!ENDPOINT) {
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        return { via: 'mailto' };
    }
    const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
    });
    if (!res.ok) throw new Error("Your message couldn't be sent. Please try again or email me directly.");
    return { via: 'endpoint' };
}
