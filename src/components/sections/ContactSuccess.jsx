import { CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui';

export function ContactSuccess({ name, viaEmailApp, onReset }) {
    return (
        <div className="flex flex-col items-start gap-3" role="status">
            <CircleCheck className="h-10 w-10 text-emerald-500" aria-hidden="true" />
            <h3 className="text-xl font-bold">Thanks, {name.split(' ')[0]}!</h3>
            <p className="text-slate-600 dark:text-slate-400">
                {viaEmailApp ? 'Your email app should have opened with the message — just hit send.' : "Your message is on its way. I'll get back to you soon."}
            </p>
            <Button variant="secondary" onClick={onReset}>Send another message</Button>
        </div>
    );
}
