// ==========================================
// DEYAR Admin — Bookings Management Page
// ==========================================

import React, { useState } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  Divider,
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PageHeader from "../../components/common/PageHeader";
import StatusChip from "../../components/common/StatusChip";
import {
  useBookings,
  useBooking,
  useUpdateBookingStatus,
} from "../../hooks/use-queries";

const BookingsPage: React.FC = () => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectBookingId, setRejectBookingId] = useState("");

  const { data, isLoading } = useBookings({
    page: page + 1,
    limit: pageSize,
    search: search || undefined,
    status: statusFilter || undefined,
  });

  const { data: bookingDetail, isLoading: detailLoading } = useBooking(
    detailId || "",
  );
  const updateStatus = useUpdateBookingStatus();

  const handleApprove = async (id: string) => {
    await updateStatus.mutateAsync({ id, status: "confirmed" });
  };

  const handleReject = async () => {
    await updateStatus.mutateAsync({
      id: rejectBookingId,
      status: "rejected",
      rejectionReason: rejectReason,
    });
    setRejectDialogOpen(false);
    setRejectReason("");
  };

  const columns: GridColDef[] = [
    { field: "bookingNumber", headerName: "Booking #", width: 140 },
    {
      field: "user",
      headerName: "Customer",
      flex: 1,
      minWidth: 160,
      valueGetter: (params: any) =>
        `${params.row.user?.firstName || ""} ${params.row.user?.lastName || ""}`,
    },
    {
      field: "property",
      headerName: "Property",
      flex: 1.5,
      minWidth: 180,
      valueGetter: (params: any) => params.row.property?.nameEn || "—",
    },
    {
      field: "unit",
      headerName: "Unit",
      width: 100,
      valueGetter: (params: any) => params.row.unit?.unitNumber || "—",
    },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: (params: GridRenderCellParams) => (
        <StatusChip status={params.value} />
      ),
    },
    {
      field: "createdAt",
      headerName: "Date",
      width: 120,
      valueFormatter: (params: any) =>
        new Date(params.value).toLocaleDateString(),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Tooltip title="View Details">
            <IconButton size="small" onClick={() => setDetailId(params.row.id)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {params.row.status === "pending" && (
            <>
              <Tooltip title="Approve">
                <IconButton
                  size="small"
                  color="success"
                  onClick={() => handleApprove(params.row.id)}>
                  <CheckCircleIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reject">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => {
                    setRejectBookingId(params.row.id);
                    setRejectDialogOpen(true);
                  }}>
                  <CancelIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Bookings"
        breadcrumbs={[{ label: "Dashboard", href: "/" }, { label: "Bookings" }]}
      />

      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          placeholder="Search bookings…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 280 }}
        />
        <FormControl sx={{ minWidth: 150 }} size="small">
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="confirmed">Confirmed</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
            <MenuItem value="rejected">Rejected</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <DataGrid
        rows={data?.data || []}
        columns={columns}
        rowCount={data?.pagination?.total || 0}
        loading={isLoading}
        paginationMode="server"
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => {
          setPage(model.page);
          setPageSize(model.pageSize);
        }}
        pageSizeOptions={[10, 20, 50]}
        disableRowSelectionOnClick
        autoHeight
        sx={{ backgroundColor: "white", borderRadius: 2 }}
      />

      {/* Detail Dialog */}
      <Dialog
        open={!!detailId}
        onClose={() => setDetailId(null)}
        maxWidth="sm"
        fullWidth>
        <DialogTitle>Booking Details</DialogTitle>
        <DialogContent>
          {detailLoading ? (
            <Typography>Loading…</Typography>
          ) : bookingDetail ? (
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Booking Number
                </Typography>
                <Typography variant="body1">
                  {bookingDetail.bookingNumber}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Status
                </Typography>
                <Box>
                  <StatusChip status={bookingDetail.status} />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Customer
                </Typography>
                <Typography variant="body1">
                  {bookingDetail.user?.firstName} {bookingDetail.user?.lastName}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1">
                  {bookingDetail.user?.email}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Property
                </Typography>
                <Typography variant="body1">
                  {bookingDetail.property?.nameEn}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Unit
                </Typography>
                <Typography variant="body1">
                  {bookingDetail.unit?.unitNumber}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">
                  Date
                </Typography>
                <Typography variant="body1">
                  {new Date(bookingDetail.createdAt).toLocaleDateString()}
                </Typography>
              </Grid>
              {bookingDetail.notes && (
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    Notes
                  </Typography>
                  <Typography variant="body1">{bookingDetail.notes}</Typography>
                </Grid>
              )}
            </Grid>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailId(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog
        open={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        maxWidth="xs"
        fullWidth>
        <DialogTitle>Reject Booking</DialogTitle>
        <DialogContent>
          <TextField
            label="Rejection Reason"
            fullWidth
            multiline
            rows={3}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleReject}
            disabled={updateStatus.isPending}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingsPage;
