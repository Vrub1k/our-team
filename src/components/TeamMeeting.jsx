import "./TeamMeeting.css";

function TeamMeeting() {
  return (
    <section className="team-meeting" id="team-meeting">
      <div className="team-meeting-container">
        <h2>Наша команда на зв’язку</h2>
        <p className="team-meeting-subtitle">
          Моменти, які об’єднують нас навіть на відстані.
        </p>

        <div className="team-meeting-image">
          <img
            src={`${import.meta.env.BASE_URL}team-meeting.jpg`}
            alt="Наша командна онлайн-зустріч"
          />
        </div>
      </div>
    </section>
  );
}

export default TeamMeeting;
