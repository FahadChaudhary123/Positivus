import "../global/Team.css";
import john from "../assets/Team/john.svg";
import jane from "../assets/Team/jane.svg";
import michael from "../assets/Team/michael.svg";
import emily from "../assets/Team/emily.svg";
import brian from "../assets/Team/brian.svg";
import sarah from "../assets/Team/sarah.svg";

const teamMembers = [
  {
    name: "John Smith",
    role: "CEO and Founder",
    description:
      "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
    image: john,
  },
  {
    name: "Jane Doe",
    role: "Director of Operations",
    description:
      "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
    image: jane,
  },
  {
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    description:
      "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
    image: michael,
  },
  {
    name: "Emily Johnson",
    role: "PPC Manager",
    description:
      "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
    image: emily,
  },
  {
    name: "Brian Williams",
    role: "Social Media Specialist",
    description:
      "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
    image: brian,
  },
  {
    name: "Sarah Kim",
    role: "Content Creator",
    description:
      "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
    image: sarah,
  },
];

export default function Team() {
  return (
    <section className="team-section">
      <div className="team-header">
        <span className="team-badge">Team</span>
        <p className="team-subtitle">
          Meet the skilled and experienced team behind our successful digital
          marketing strategies
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-top">
              <div className="avatar-wrapper">
                <span className="blob" />
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />
              </div>

              <div className="linkedin">in</div>
            </div>

            <h3>{member.name}</h3>
            <span className="role">{member.role}</span>

            <div className="divider" />

            <p>{member.description}</p>
          </div>
        ))}
      </div>

      <div className="team-cta">
        <button>See all team</button>
      </div>
    </section>
  );
}
