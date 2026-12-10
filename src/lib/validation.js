import { z } from 'zod';

const NAME_PATTERN = /^\p{L}[\p{L}\p{M}' .-]*$/u;

export const contactSchema = z.object({
    name: z.string().trim()
        .min(2, 'Enter your name (at least 2 letters).')
        .max(100, 'That name is too long.')
        .regex(NAME_PATTERN, 'Use letters, spaces, apostrophes or hyphens only.'),
    email: z.string().trim()
        .min(1, 'Enter your email.')
        .max(254, 'That email is too long.')
        .email('Enter a valid email, like name@example.com.'),
    message: z.string().trim()
        .min(10, 'Tell me a little more (at least 10 characters).')
        .max(5000, 'Keep the message under 5,000 characters.'),
});

/** First error message per field: `{ email: 'Enter a valid email…' }`. */
export function fieldErrors(zodError) {
    const out = {};
    for (const issue of zodError.issues) {
        const key = issue.path[0] ?? '_form';
        if (!(key in out)) out[key] = issue.message;
    }
    return out;
}
