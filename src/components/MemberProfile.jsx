function MemberProfile({ member, onBack }) {
  return (
    <section className="member-profile">
      <div className="container">
        <div className="profile-header">
          <div className="profile-photo">
            {member.photo ? (
              <img src={member.photo} alt={member.name} />
            ) : (
              <span>{member.name.charAt(0)}</span>
            )}
          </div>

          <div>
            <h2>{member.name}</h2>
            {/* <p>Учасник команди TEAM 10</p> */}
          </div>
        </div>

        <div className="profile-details">
          <div>
            <h3>Про себе</h3>
            <p>{member.story}</p>
          </div>

          <div>
            <h3>Професійний досвід</h3>
            <p>{member.experience}</p>
          </div>

          <div>
            <h3>Чому обрав цю сферу</h3>
            <p>{member.motivation}</p>
          </div>

          <div>
            <h3>Мета навчання</h3>
            <p>{member.goal}</p>
          </div>

          <div>
            <h3>Моя суперсила</h3>
            <p>{member.superpower}</p>
          </div>

          <div>
            <h3>Чим можу бути корисним</h3>
            <p>{member.help}</p>
          </div>

          <div>
            <h3>Моє майбутнє</h3>
            <p>{member.future}</p>
          </div>
          <button onClick={onBack} className="back-button">
            ← Назад до команди
          </button>
        </div>
      </div>
    </section>
  );
}

export default MemberProfile;
