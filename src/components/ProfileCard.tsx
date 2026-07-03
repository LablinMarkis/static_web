type ProfileCardProps = {
  name: string;
  role: string;
  email: string;
  location: string;
  bio: string;
  skills: string[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
};

export default function ProfileCard({
  name,
  role,
  email,
  location,
  bio,
  skills,
  education,
}: ProfileCardProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-secondary text-3xl font-bold text-white">
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-foreground">{name}</h3>
            <p className="text-sm text-accent">{role}</p>
            <p className="mt-2 text-sm text-muted">{bio}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-4 sm:justify-start">
              <span className="text-xs text-muted">{email}</span>
              <span className="text-xs text-muted">{location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Fitness Specialties
        </h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Certifications &amp; Training
        </h4>
        <div className="space-y-4">
          {education.map((item) => (
            <div
              key={item.degree}
              className="flex items-start gap-4 border-l-2 border-accent/30 pl-4"
            >
              <div>
                <p className="font-medium text-foreground">{item.degree}</p>
                <p className="text-sm text-muted">{item.school}</p>
                <p className="text-xs text-muted">{item.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
