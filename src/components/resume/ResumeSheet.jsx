import { ResumeSection } from './ResumeSection';
import { ResumeJob } from './ResumeJob';

/** The paper itself: always dark ink on white, in either site theme and in print. */
export function ResumeSheet({ profile, resume }) {
    return (
        <article className="flex flex-col gap-6 rounded-lg bg-white p-8 text-[14.5px] leading-normal text-[#1a1d23] shadow-xl shadow-black/20 sm:p-[72px] print:rounded-none print:p-0 print:shadow-none">
            <header className="flex flex-col gap-1.5 border-b-2 border-[#1a1d23] pb-5">
                <h1 className="font-display text-[38px] font-semibold leading-tight tracking-tight">{profile.name}</h1>
                <p className="text-base font-semibold text-[#1f4e7a]">{resume.title}</p>
                <p className="text-[13px] text-[#3f4652]">
                    {resume.location} · <a className="text-[#1f4e7a] hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a> · {resume.phone} ·{' '}
                    <a className="text-[#1f4e7a] hover:underline" href={resume.linkedin.href}>{resume.linkedin.label}</a>
                </p>
            </header>

            <ResumeSection title="Professional summary">
                <p>{resume.summary}</p>
            </ResumeSection>

            <ResumeSection title="Technical skills">
                <dl className="flex flex-col gap-1">
                    {resume.skills.map(([group, items]) => (
                        <div key={group}><dt className="inline font-semibold">{group}: </dt><dd className="inline">{items}</dd></div>
                    ))}
                </dl>
            </ResumeSection>

            <ResumeSection title="Professional experience">
                <div className="flex flex-col gap-4">
                    {resume.experience.map((job) => <ResumeJob key={`${job.company}-${job.period}`} job={job} />)}
                </div>
            </ResumeSection>

            <ResumeSection title="Education">
                {resume.education.map((e) => (
                    <div key={e.degree} className="flex flex-wrap justify-between gap-x-4 gap-y-1 break-inside-avoid">
                        <p><strong>{e.degree}</strong><br />{e.school}</p>
                        <p className="text-[13px] text-[#3f4652]">{e.period}</p>
                    </div>
                ))}
            </ResumeSection>
        </article>
    );
}
