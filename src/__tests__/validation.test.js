import { describe, it, expect } from 'vitest';
import { contactSchema, fieldErrors } from '@/lib/validation';

describe('contactSchema', () => {
    const valid = { name: 'Piyush Singh', email: 'p@example.com', message: 'Hello, I have a project for you.' };

    it('accepts a valid message', () => expect(contactSchema.safeParse(valid).success).toBe(true));

    it('rejects bad name, email and short message', () => {
        const r = contactSchema.safeParse({ name: 'R2', email: 'nope', message: 'hi' });
        expect(Object.keys(fieldErrors(r.error)).sort()).toEqual(['email', 'message', 'name']);
    });

    it('accepts accented and hyphenated names', () => {
        expect(contactSchema.safeParse({ ...valid, name: "José O'Neil-Smith" }).success).toBe(true);
    });
});
