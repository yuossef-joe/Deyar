// ==========================================
// DEYAR Admin — Dashboard Page
// ==========================================

import React, { useState } from "react";
import { Grid, Typography, Box, Skeleton } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ApartmentIcon from "@mui/icons-material/Apartment";
import BookOnlineIcon from "@mui/icons-material/BookOnline";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import StatsCard from "../../components/dashboard/StatsCard";
import BookingTrendChart from "../../components/dashboard/BookingTrendChart";
import PopularPropertiesChart from "../../components/dashboard/PopularPropertiesChart";
import UserGrowthChart from "../../components/dashboard/UserGrowthChart";
import {
  useAnalyticsOverview,
  useBookingTrends,
  usePopularProperties,
  useUserGrowth,
} from "../../hooks/use-queries";

const DashboardPage: React.FC = () => {
  const [bookingPeriod, setBookingPeriod] = useState("30d");
  const [userPeriod, setUserPeriod] = useState("30d");

  const { data: overview, isLoading: overviewLoading } = useAnalyticsOverview();
  const { data: bookingTrends, isLoading: trendsLoading } =
    useBookingTrends(bookingPeriod);
  const { data: popularProperties, isLoading: popularLoading } =
    usePopularProperties();
  const { data: userGrowth, isLoading: growthLoading } =
    useUserGrowth(userPeriod);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Dashboard
      </Typography>

      {/* Stats Row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} lg={3}>
          {overviewLoading ? (
            <Skeleton variant="rounded" height={140} />
          ) : (
            <StatsCard
              title="Total Users"
              value={overview?.totalUsers?.toLocaleString() || "0"}
              change={overview?.userGrowthPercent}
              icon={<PeopleIcon />}
              color="#1B4332"
            />
          )}
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          {overviewLoading ? (
            <Skeleton variant="rounded" height={140} />
          ) : (
            <StatsCard
              title="Properties"
              value={overview?.totalProperties?.toLocaleString() || "0"}
              change={overview?.propertyGrowthPercent}
              icon={<ApartmentIcon />}
              color="#D4A843"
            />
          )}
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          {overviewLoading ? (
            <Skeleton variant="rounded" height={140} />
          ) : (
            <StatsCard
              title="Bookings"
              value={overview?.totalBookings?.toLocaleString() || "0"}
              change={overview?.bookingGrowthPercent}
              icon={<BookOnlineIcon />}
              color="#0288D1"
            />
          )}
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          {overviewLoading ? (
            <Skeleton variant="rounded" height={140} />
          ) : (
            <StatsCard
              title="Revenue"
              value={`SAR ${(overview?.totalRevenue || 0).toLocaleString()}`}
              change={overview?.revenueGrowthPercent}
              icon={<AttachMoneyIcon />}
              color="#2E7D32"
            />
          )}
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} lg={8}>
          {trendsLoading ? (
            <Skeleton variant="rounded" height={380} />
          ) : (
            <BookingTrendChart
              data={bookingTrends || []}
              period={bookingPeriod}
              onPeriodChange={setBookingPeriod}
            />
          )}
        </Grid>
        <Grid item xs={12} lg={4}>
          {popularLoading ? (
            <Skeleton variant="rounded" height={380} />
          ) : (
            <PopularPropertiesChart data={popularProperties || []} />
          )}
        </Grid>
      </Grid>

      {/* User Growth */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          {growthLoading ? (
            <Skeleton variant="rounded" height={380} />
          ) : (
            <UserGrowthChart
              data={userGrowth || []}
              period={userPeriod}
              onPeriodChange={setUserPeriod}
            />
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
