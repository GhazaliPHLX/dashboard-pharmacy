import React from "react";

interface Props {
  title: string;
  icon: React.ReactNode;
  value: string | number;
}

export default function MedicineCard({ title, icon, value }: Props) {
  return (
    <div className="bg-white border rounded-lg shadow p-4 flex items-center justify-between">
      <div>
        <h3 className="text-sm text-gray-500">{title}</h3>
        <p className="text-xl font-bold">{value}</p>
      </div>
      <div>{icon}</div>
    </div>
  );
}
