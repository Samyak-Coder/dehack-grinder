import { Linkedin } from "lucide-react";

export default function SeniorCard({ senior }) {
  const mail = "example.mail@pilani.bits-pilani.ac.in"
  return (
    <div className="senior-card">
      <div className="senior-card__header">
        <h3 className="senior-card__name">{senior.Name}</h3>
        <span className="senior-card__type">{senior.Type}</span>
      </div>
<p className="senior-card__desc beta">
        {mail}
      </p>
      <p className="senior-card__field">
        <strong>{senior.PrimaryField}</strong>
      </p>

      <p className="senior-card__desc">
        {senior.Description}
      </p>

      <div className="senior-card__meta">
        <span>{senior.Branch}</span>
        <span>•</span>
        <span>{senior.State}</span>
      </div>

      <div className="senior-card__skills">
        {senior.Skills.map((skill) => (
          <span key={skill} className="senior-card__chip">
            {skill}
          </span>
        ))}
      </div>

      <div className="senior-card__footer">
        <span className="senior-card__experience">
          {senior.Experience}
        </span>

        <a
          href={senior.LinkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="senior-card__linkedin"
        >
          <Linkedin size={18} />
        </a>
      </div>
    </div>
  );
}