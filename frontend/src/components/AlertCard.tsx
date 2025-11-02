import React from "react";
import { AlertCircle } from "lucide-react";
import type { LowStockAlert } from "../types/medicine.type";

const AlertCard: React.FC<LowStockAlert> = ({ name, stock, minStock }) => (
  <div
    className="bg-white rounded-lg shadow-sm p-4 border-l-4 flex items-start gap-3 hover:shadow-md transition-shadow"
    style={{ borderLeftColor: "var(--color-accent)" }}
  >
    <AlertCircle
      className="w-5 h-5 mt-0.5 flex-shrink-0"
      style={{ color: "var(--color-accent)" }}
    />
    <div className="flex-1">
      <h4 className="font-semibold" style={{ color: "var(--color-text-main)" }}>
        {name}
      </h4>
      <p className="text-sm text-gray-600">
        Stok tersisa:{" "}
        <span
          className="font-semibold"
          style={{ color: "var(--color-accent)" }}
        >
          {stock}
        </span>{" "}
        unit (Min: {minStock} unit)
      </p>
    </div>
  </div>
);

export default AlertCard;
