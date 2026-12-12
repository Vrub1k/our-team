import { useState, useEffect } from "react";
import TeamMember from "./TeamMember";
import MemberProfile from "./MemberProfile";
import member1Photo from "../assets/team/member-1.jpg";
import member2Photo from "../assets/team/member-2.jpg";
import member3Photo from "../assets/team/member-3.jpg";
import member4Photo from "../assets/team/member-4.jpg";
import member5Photo from "../assets/team/member-5.jpg";
import member6Photo from "../assets/team/member-6.jpg";
import member7Photo from "../assets/team/member-7.jpg";
import member8Photo from "../assets/team/member-8.jpg";
import member9Photo from "../assets/team/member-9.jpg";
import member10Photo from "../assets/team/member-10.jpg";

const members = [
  {
    id: 1,
    name: "Учасник 1",
    photo: member1Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 2,
    name: "Учасник 2",
    photo: member2Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 3,
    name: "Учасник 3",
    photo: member3Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 4,
    name: "Учасник 4",
    photo: member4Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 5,
    name: "Учасник 5",
    photo: member5Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 6,
    name: "Учасник 6",
    photo: member6Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 7,
    name: "Учасник 7",
    photo: member7Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 8,
    name: "Учасник 8",
    photo: member8Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 9,
    name: "Учасник 9",
    photo: member9Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
  {
    id: 10,
    name: "Учасник 10",
    photo: member10Photo,
    story: "Коротка історія про себе.",
    experience: "Професійний досвід або сфера діяльності.",
    motivation: "Чому вирішив працювати в цій сфері.",
    goal: "Мета під час навчання.",
    superpower: "Моя суперсила.",
    help: "Чим можу бути корисним іншим студентам.",
    future: "Де бачу себе після навчання.",
  },
];

function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  useEffect(() => {
    if (selectedMember) {
      const profile = document.querySelector(".member-profile");

      if (profile) {
        const headerHeight =
          document.querySelector(".header")?.offsetHeight || 0;

        const top =
          profile.getBoundingClientRect().top +
          window.scrollY -
          headerHeight -
          15;

        window.scrollTo({
          top,
          behavior: "smooth",
        });
      }
    }
  }, [selectedMember]);

  return (
    <section className="team" id="team">
      {selectedMember ? (
        <MemberProfile
          member={selectedMember}
          onBack={() => setSelectedMember(null)}
        />
      ) : (
        <div className="container">
          <h2>Наша команда</h2>

          <p className="team-subtitle">Десять людей, одна спільна мета.</p>

          <div className="team-grid">
            {members.map((member) => (
              <TeamMember
                key={member.id}
                number={member.id}
                name={member.name}
                photo={member.photo}
                role="Учасник команди"
                description={member.story}
                onClick={() => setSelectedMember(member)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Team;
