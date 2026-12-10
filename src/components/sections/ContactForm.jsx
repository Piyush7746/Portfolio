import { Button, TextField } from '@/components/ui';

/** Name, email, message. `form` comes from useForm(contactSchema). */
export function ContactForm({ form, onSubmit, sending, error }) {
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
            <h3 className="font-display text-xl font-semibold">Send a message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Name" autoComplete="name" maxLength={100} {...form.field('name')} />
                <TextField label="Email" type="email" autoComplete="email" maxLength={254} {...form.field('email')} />
            </div>
            <TextField label="Message" multiline maxLength={5000} placeholder="What would you like to talk about?" {...form.field('message')} />
            {error && <p role="alert" className="text-sm font-medium text-coral">{error}</p>}
            <div><Button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</Button></div>
        </form>
    );
}
