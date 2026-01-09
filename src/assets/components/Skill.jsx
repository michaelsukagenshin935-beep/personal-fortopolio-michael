import { useState } from "react";

export default function SkillSection() {
  const [skills] = useState([
    { name: "HTML", level: 90 },
    { name: "CSS", level: 75 },
    { name: "JavaScript", level: 70 },
    { name: "React JS", level: 80 },
  ]);

  return (
    <section id="skill" className="container mx-auto py-16 px-4 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">My Skills</h2>

      <div className="space-y-6">
        {skills.map((s) => (
          <div key={s.name}>
            <div className="flex justify-between text-gray-900 font-semibold">
              <span>{s.name}</span>
              <span>{s.level}%</span>
            </div>

            <div className="w-full h-2 bg-gray-700 rounded-xl mt-1">
              <div
                className="h-2 bg-blue-600 rounded-xl"
                style={{ width: `${s.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
