// ==========================================
// DEYAR Admin — User Growth Chart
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
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { UserGrowth } from "../../types";

interface UserGrowthChartProps {
  data: UserGrowth[];
  period: string;
  onPeriodChange: (period: string) => void;
}

const UserGrowthChart: React.FC<UserGrowthChartProps> = ({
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
          <Typography variant="h6">User Growth</Typography>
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
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="totalUsers"
              stroke="#1B4332"
              fill="#1B433220"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="newUsers"
              stroke="#D4A843"
              fill="#D4A84320"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default UserGrowthChart;
