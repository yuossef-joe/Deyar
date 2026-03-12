// ==========================================
// DEYAR Admin — Booking Trends Chart
// ==========================================

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { BookingTrend } from "../../types";

interface BookingTrendChartProps {
  data: BookingTrend[];
  period: string;
  onPeriodChange: (period: string) => void;
}

const BookingTrendChart: React.FC<BookingTrendChartProps> = ({
  data,
  period,
  onPeriodChange,
}) => {
  return (
    <Card>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}>
          <Typography variant="h6">Booking Trends</Typography>
          <ToggleButtonGroup
            size="small"
            value={period}
            exclusive
            onChange={(_e, val) => val && onPeriodChange(val)}>
            <ToggleButton value="7d">7D</ToggleButton>
            <ToggleButton value="30d">30D</ToggleButton>
            <ToggleButton value="90d">90D</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#1B4332"
              strokeWidth={2}
              dot={{ fill: "#1B4332", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default BookingTrendChart;
