// ==========================================
// DEYAR Admin — Properties List Page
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
  Chip,
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import StatusChip from "../../components/common/StatusChip";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { useProperties, useDeleteProperty } from "../../hooks/use-queries";

const PropertiesPage: React.FC = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useProperties({
    page: page + 1,
    limit: pageSize,
    search: search || undefined,
    type: typeFilter || undefined,
  });

  const deleteProperty = useDeleteProperty();

  const handleDelete = async () => {
    if (deleteId) {
      await deleteProperty.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  const columns: GridColDef[] = [
    {
      field: "images",
      headerName: "",
      width: 70,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          component="img"
          src={params.value?.[0] || "/placeholder.png"}
          alt=""
          sx={{ width: 50, height: 50, borderRadius: 1, objectFit: "cover" }}
        />
      ),
    },
    { field: "nameEn", headerName: "Name (EN)", flex: 1.5, minWidth: 200 },
    {
      field: "type",
      headerName: "Type",
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <Chip label={params.value} size="small" variant="outlined" />
      ),
    },
    {
      field: "developer",
      headerName: "Developer",
      flex: 1,
      minWidth: 150,
      valueGetter: (params: any) => params.row.developer?.nameEn || "—",
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
      minWidth: 120,
      valueGetter: (params: any) => params.row.city?.nameEn || "—",
    },
    {
      field: "unitCount",
      headerName: "Units",
      width: 80,
      type: "number",
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <StatusChip status={params.value} />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 140,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Tooltip title="View Units">
            <IconButton
              size="small"
              onClick={() => navigate(`/properties/${params.row.id}/units`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              color="primary"
              onClick={() => navigate(`/properties/${params.row.id}/edit`)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              color="error"
              onClick={() => setDeleteId(params.row.id)}>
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
        title="Properties"
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Properties" },
        ]}
        actionLabel="Add Property"
        actionHref="/properties/new"
      />

      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          placeholder="Search properties…"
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
          <InputLabel>Type</InputLabel>
          <Select
            value={typeFilter}
            label="Type"
            onChange={(e) => setTypeFilter(e.target.value)}>
            <MenuItem value="">All Types</MenuItem>
            <MenuItem value="apartment">Apartment</MenuItem>
            <MenuItem value="villa">Villa</MenuItem>
            <MenuItem value="townhouse">Townhouse</MenuItem>
            <MenuItem value="penthouse">Penthouse</MenuItem>
            <MenuItem value="duplex">Duplex</MenuItem>
            <MenuItem value="land">Land</MenuItem>
            <MenuItem value="commercial">Commercial</MenuItem>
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
        rowHeight={60}
        sx={{
          backgroundColor: "white",
          borderRadius: 2,
          "& .MuiDataGrid-cell": { py: 1 },
        }}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Property"
        message="Are you sure you want to delete this property? All associated units and bookings will also be removed."
        confirmColor="error"
        confirmLabel="Delete"
        loading={deleteProperty.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default PropertiesPage;
