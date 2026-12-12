function TeamMember({ name, role, description, photo, onClick }) {
  return (
    <article
      className="team-member"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="member-card-photo">
        {photo ? <img src={photo} alt={name} /> : <span>{name.charAt(0)}</span>}
      </div>

      <div className="member-info">
        <h3>{name}</h3>
        <p className="member-role">{role}</p>
        <p className="member-description">{description}</p>
      </div>
    </article>
  );
}

export default TeamMember;
