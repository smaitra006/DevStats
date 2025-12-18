import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

export const SkillRadar = ({ data }) => {
  const chartData = [
    { subject: "Easy", A: data.easySolved },
    { subject: "Med", A: data.mediumSolved },
    { subject: "Hard", A: data.hardSolved },
    {
      subject: "Rank",
      A: data.ranking ? Math.max(0, 100 - data.ranking / 10000) : 0,
    },
  ];

  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
          />
          <Radar
            dataKey="A"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
