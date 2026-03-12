// ==========================================
// DEYAR Admin — Popular Properties Chart
// ==========================================

import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PopularProperty } from "../../types";

interface PopularPropertiesChartProps {
  data: PopularProperty[];
}

const PopularPropertiesChart: React.FC<PopularPropertiesChartProps> = ({
  data,
}) => {
  const chartData = data.map((p) => ({
    name: p.name.length > 20 ? p.name.substring(0, 20) + "…" : p.name,
    bookings: p.bookingCount,
    views: p.viewCount,
  }));

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Popular Properties
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 11 }}
              width={80}
            />
            <Tooltip />
            <Bar dataKey="bookings" fill="#1B4332" radius={[0, 4, 4, 0]} />
            <Bar dataKey="views" fill="#D4A843" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default PopularPropertiesChart;
