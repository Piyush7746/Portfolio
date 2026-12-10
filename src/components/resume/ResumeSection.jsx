/** Mono, blue, upper-case section title over its content. */
export function ResumeSection({ title, children }) {
    return (
        <section className="flex flex-col gap-2">
            <h2 className="font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-[#1f4e7a] break-after-avoid">{title}</h2>
            {children}
        </section>
    );
}
