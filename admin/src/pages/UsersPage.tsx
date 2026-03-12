// ==========================================
// DEYAR Admin — Users Management Page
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
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import PageHeader from "../../components/common/PageHeader";
import StatusChip from "../../components/common/StatusChip";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import {
  useUsers,
  useUpdateUserStatus,
  useDeleteUser,
} from "../../hooks/use-queries";
import { IconButton, Tooltip } from "@mui/material";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

const UsersPage: React.FC = () => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    type: "status" | "delete";
    userId: string;
    newStatus?: string;
  }>({ open: false, type: "status", userId: "" });

  const { data, isLoading } = useUsers({
    page: page + 1,
    limit: pageSize,
    search: search || undefined,
    status: statusFilter || undefined,
  });

  const updateStatus = useUpdateUserStatus();
  const deleteUser = useDeleteUser();

  const handleConfirm = async () => {
    if (confirmDialog.type === "delete") {
      await deleteUser.mutateAsync(confirmDialog.userId);
    } else if (confirmDialog.newStatus) {
      await updateStatus.mutateAsync({
        id: confirmDialog.userId,
        status: confirmDialog.newStatus,
      });
    }
    setConfirmDialog({ open: false, type: "status", userId: "" });
  };

  const columns: GridColDef[] = [
    { field: "firstName", headerName: "First Name", flex: 1, minWidth: 120 },
    { field: "lastName", headerName: "Last Name", flex: 1, minWidth: 120 },
    { field: "email", headerName: "Email", flex: 1.5, minWidth: 200 },
    { field: "phone", headerName: "Phone", flex: 1, minWidth: 130 },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <StatusChip status={params.value} />
      ),
    },
    {
      field: "createdAt",
      headerName: "Joined",
      width: 120,
      valueFormatter: (params: any) =>
        new Date(params.value).toLocaleDateString(),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 140,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          {params.row.status === "active" ? (
            <Tooltip title="Suspend User">
              <IconButton
                size="small"
                color="warning"
                onClick={() =>
                  setConfirmDialog({
                    open: true,
                    type: "status",
                    userId: params.row.id,
                    newStatus: "suspended",
                  })
                }>
                <BlockIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title="Activate User">
              <IconButton
                size="small"
                color="success"
                onClick={() =>
                  setConfirmDialog({
                    open: true,
                    type: "status",
                    userId: params.row.id,
                    newStatus: "active",
                  })
                }>
                <CheckCircleIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title="Delete User">
            <IconButton
              size="small"
              color="error"
              onClick={() =>
                setConfirmDialog({
                  open: true,
                  type: "delete",
                  userId: params.row.id,
                })
              }>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Users"
        breadcrumbs={[{ label: "Dashboard", href: "/" }, { label: "Users" }]}
      />

      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          placeholder="Search users…"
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
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
            <MenuItem value="suspended">Suspended</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Data Table */}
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
        sx={{
          backgroundColor: "white",
          borderRadius: 2,
          "& .MuiDataGrid-cell": { py: 1 },
        }}
      />

      <ConfirmDialog
        open={confirmDialog.open}
        title={
          confirmDialog.type === "delete" ? "Delete User" : "Update User Status"
        }
        message={
          confirmDialog.type === "delete"
            ? "Are you sure you want to delete this user? This action cannot be undone."
            : `Are you sure you want to ${confirmDialog.newStatus === "suspended" ? "suspend" : "activate"} this user?`
        }
        confirmColor={confirmDialog.type === "delete" ? "error" : "primary"}
        confirmLabel={confirmDialog.type === "delete" ? "Delete" : "Update"}
        loading={updateStatus.isPending || deleteUser.isPending}
        onConfirm={handleConfirm}
        onCancel={() =>
          setConfirmDialog({ open: false, type: "status", userId: "" })
        }
      />
    </Box>
  );
};

export default UsersPage;
