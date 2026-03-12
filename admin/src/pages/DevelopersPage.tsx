// ==========================================
// DEYAR Admin — Developers Management Page
// ==========================================

import React, { useState } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { useDevelopers, useDeleteDeveloper } from "../../hooks/use-queries";

const DevelopersPage: React.FC = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useDevelopers({
    page: page + 1,
    limit: pageSize,
    search: search || undefined,
  });

  const deleteDeveloper = useDeleteDeveloper();

  const handleDelete = async () => {
    if (deleteId) {
      await deleteDeveloper.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  const columns: GridColDef[] = [
    {
      field: "logo",
      headerName: "",
      width: 60,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box
          component="img"
          src={params.value || "/placeholder.png"}
          alt=""
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      ),
    },
    { field: "nameEn", headerName: "Name (EN)", flex: 1, minWidth: 180 },
    { field: "nameAr", headerName: "Name (AR)", flex: 1, minWidth: 180 },
    {
      field: "propertyCount",
      headerName: "Properties",
      width: 110,
      type: "number",
    },
    {
      field: "createdAt",
      headerName: "Created",
      width: 120,
      valueFormatter: (params: any) =>
        new Date(params.value).toLocaleDateString(),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              color="primary"
              onClick={() => navigate(`/developers/${params.row.id}/edit`)}>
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
        title="Developers"
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Developers" },
        ]}
        actionLabel="Add Developer"
        actionHref="/developers/new"
      />

      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search developers…"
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
        rowHeight={56}
        sx={{ backgroundColor: "white", borderRadius: 2 }}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Developer"
        message="Are you sure you want to delete this developer? Associated properties will not be deleted."
        confirmColor="error"
        confirmLabel="Delete"
        loading={deleteDeveloper.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default DevelopersPage;
