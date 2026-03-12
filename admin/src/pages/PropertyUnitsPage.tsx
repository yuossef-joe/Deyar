// ==========================================
// DEYAR Admin — Property Units Page
// ==========================================

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHeader from "../../components/common/PageHeader";
import StatusChip from "../../components/common/StatusChip";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import {
  useProperty,
  usePropertyUnits,
  useCreateUnit,
  useUpdateUnit,
  useDeleteUnit,
} from "../../hooks/use-queries";

const unitSchema = z.object({
  unitNumber: z.string().min(1, "Unit number is required"),
  type: z.string().min(1, "Type is required"),
  floor: z.coerce.number().optional(),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  area: z.coerce.number().min(1, "Area is required"),
  price: z.coerce.number().min(1, "Price is required"),
  status: z.string().default("available"),
});

type UnitFormData = z.infer<typeof unitSchema>;

const PropertyUnitsPage: React.FC = () => {
  const { id: propertyId } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: property } = useProperty(propertyId || "");
  const { data: units, isLoading } = usePropertyUnits(propertyId || "");

  const createUnit = useCreateUnit();
  const updateUnit = useUpdateUnit();
  const deleteUnit = useDeleteUnit();

  const [formOpen, setFormOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<UnitFormData>({
    resolver: zodResolver(unitSchema),
    defaultValues: { status: "available", bedrooms: 0, bathrooms: 0 },
  });

  const openCreate = () => {
    setEditingUnit(null);
    reset({
      unitNumber: "",
      type: "",
      floor: undefined,
      bedrooms: 0,
      bathrooms: 0,
      area: 0,
      price: 0,
      status: "available",
    });
    setFormOpen(true);
  };

  const openEdit = (unit: any) => {
    setEditingUnit(unit);
    reset(unit);
    setFormOpen(true);
  };

  const onSubmit = async (data: UnitFormData) => {
    if (!propertyId) return;
    if (editingUnit) {
      await updateUnit.mutateAsync({
        propertyId,
        unitId: editingUnit.id,
        data,
      });
    } else {
      await createUnit.mutateAsync({ propertyId, data });
    }
    setFormOpen(false);
  };

  const handleDelete = async () => {
    if (propertyId && deleteId) {
      await deleteUnit.mutateAsync({ propertyId, unitId: deleteId });
      setDeleteId(null);
    }
  };

  const columns: GridColDef[] = [
    { field: "unitNumber", headerName: "Unit #", width: 100 },
    { field: "type", headerName: "Type", width: 120 },
    { field: "floor", headerName: "Floor", width: 80, type: "number" },
    { field: "bedrooms", headerName: "Beds", width: 80, type: "number" },
    { field: "bathrooms", headerName: "Baths", width: 80, type: "number" },
    { field: "area", headerName: "Area (m²)", width: 100, type: "number" },
    {
      field: "price",
      headerName: "Price (SAR)",
      width: 130,
      type: "number",
      valueFormatter: (params: any) => params.value?.toLocaleString(),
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
      width: 120,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              color="primary"
              onClick={() => openEdit(params.row)}>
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
        title={`Units — ${property?.nameEn || "Property"}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Properties", href: "/properties" },
          { label: "Units" },
        ]}
        actionLabel="Add Unit"
        onAction={openCreate}
      />

      <DataGrid
        rows={units || []}
        columns={columns}
        loading={isLoading}
        disableRowSelectionOnClick
        autoHeight
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 25 } } }}
        sx={{
          backgroundColor: "white",
          borderRadius: 2,
        }}
      />

      {/* Unit Form Dialog */}
      <Dialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        maxWidth="sm"
        fullWidth>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle>{editingUnit ? "Edit Unit" : "Add Unit"}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={6}>
                <TextField
                  label="Unit Number"
                  fullWidth
                  {...register("unitNumber")}
                  error={!!errors.unitNumber}
                  helperText={errors.unitNumber?.message}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Type"
                      fullWidth
                      error={!!errors.type}
                      helperText={errors.type?.message}>
                      <MenuItem value="studio">Studio</MenuItem>
                      <MenuItem value="1br">1 Bedroom</MenuItem>
                      <MenuItem value="2br">2 Bedrooms</MenuItem>
                      <MenuItem value="3br">3 Bedrooms</MenuItem>
                      <MenuItem value="4br">4 Bedrooms</MenuItem>
                      <MenuItem value="5br+">5+ Bedrooms</MenuItem>
                      <MenuItem value="penthouse">Penthouse</MenuItem>
                      <MenuItem value="duplex">Duplex</MenuItem>
                    </TextField>
                  )}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Floor"
                  fullWidth
                  type="number"
                  {...register("floor")}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Bedrooms"
                  fullWidth
                  type="number"
                  {...register("bedrooms")}
                  error={!!errors.bedrooms}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Bathrooms"
                  fullWidth
                  type="number"
                  {...register("bathrooms")}
                  error={!!errors.bathrooms}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Area (m²)"
                  fullWidth
                  type="number"
                  {...register("area")}
                  error={!!errors.area}
                  helperText={errors.area?.message}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Price (SAR)"
                  fullWidth
                  type="number"
                  {...register("price")}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} select label="Status" fullWidth>
                      <MenuItem value="available">Available</MenuItem>
                      <MenuItem value="reserved">Reserved</MenuItem>
                      <MenuItem value="sold">Sold</MenuItem>
                    </TextField>
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={createUnit.isPending || updateUnit.isPending}>
              {createUnit.isPending || updateUnit.isPending ? (
                <CircularProgress size={20} />
              ) : editingUnit ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Unit"
        message="Are you sure you want to delete this unit?"
        confirmColor="error"
        confirmLabel="Delete"
        loading={deleteUnit.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default PropertyUnitsPage;
