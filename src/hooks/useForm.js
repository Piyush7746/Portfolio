import { useCallback, useState } from 'react';
import { fieldErrors } from '@/lib/validation';

/**
 * Small form-state hook.
 *   const form = useForm({ schema, initialValues });
 *   <form onSubmit={form.handleSubmit((values) => send(values))}>
 *     <TextField label="Email" {...form.field('email')} />
 * `handleSubmit` validates with the zod schema and only calls back with clean values.
 */
export function useForm({ schema, initialValues }) {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});

    const setField = useCallback((name, value) => {
        setValues((v) => ({ ...v, [name]: value }));
        setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
    }, []);

    const field = (name) => ({
        name,
        value: values[name] ?? '',
        onChange: (e) => setField(name, e.target.value),
        error: errors[name],
    });

    const handleSubmit = (onValid) => (e) => {
        e?.preventDefault();
        const result = schema.safeParse(values);
        if (!result.success) {
            setErrors(fieldErrors(result.error));
            return;
        }
        setErrors({});
        onValid(result.data);
    };

    const reset = useCallback(() => { setValues(initialValues); setErrors({}); }, [initialValues]);

    return { values, errors, setField, field, handleSubmit, reset };
}
