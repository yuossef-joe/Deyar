// ==========================================
// DEYAR Admin — Property Form Page (Create/Edit)
// ==========================================

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  MenuItem,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHeader from "../../components/common/PageHeader";
import ImageUploader from "../../components/common/ImageUploader";
import {
  useProperty,
  useCreateProperty,
  useUpdateProperty,
} from "../../hooks/use-queries";

const propertySchema = z.object({
  nameEn: z.string().min(3, "Name (EN) is required"),
  nameAr: z.string().min(3, "Name (AR) is required"),
  descriptionEn: z.string().min(10, "Description (EN) is required"),
  descriptionAr: z.string().min(10, "Description (AR) is required"),
  type: z.string().min(1, "Type is required"),
  developerId: z.string().min(1, "Developer is required"),
  cityId: z.string().min(1, "City is required"),
  districtId: z.string().optional(),
  addressEn: z.string().optional(),
  addressAr: z.string().optional(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  yearBuilt: z.coerce.number().optional(),
  totalUnits: z.coerce.number().optional(),
  status: z.string().default("draft"),
});

type PropertyFormData = z.infer<typeof propertySchema>;

const PropertyFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { data: property, isLoading: loadingProperty } = useProperty(id || "");
  const createProperty = useCreateProperty();
  const updateProperty = useUpdateProperty();

  const [images, setImages] = useState<string[]>([]);
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: { status: "draft" },
  });

  useEffect(() => {
    if (property && isEdit) {
      reset({
        nameEn: property.nameEn,
        nameAr: property.nameAr,
        descriptionEn: property.descriptionEn,
        descriptionAr: property.descriptionAr,
        type: property.type,
        developerId: property.developerId,
        cityId: property.cityId,
        districtId: property.districtId || "",
        addressEn: property.addressEn || "",
        addressAr: property.addressAr || "",
        latitude: property.latitude,
        longitude: property.longitude,
        yearBuilt: property.yearBuilt,
        totalUnits: property.totalUnits,
        status: property.status,
      });
      setImages(property.images || []);
    }
  }, [property, isEdit, reset]);

  const onSubmit = async (data: PropertyFormData) => {
    setError("");
    try {
      if (isEdit && id) {
        await updateProperty.mutateAsync({ id, data });
      } else {
        await createProperty.mutateAsync(data);
      }
      navigate("/properties");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save property.");
    }
  };

  const handleImageUpload = (files: FileList) => {
    const fileArray = Array.from(files);
    setNewImageFiles((prev) => [...prev, ...fileArray]);
    fileArray.forEach((f) => {
      const url = URL.createObjectURL(f);
      setImages((prev) => [...prev, url]);
    });
  };

  const handleImageRemove = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setNewImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  if (isEdit && loadingProperty) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const saving = createProperty.isPending || updateProperty.isPending;

  return (
    <Box>
      <PageHeader
        title={isEdit ? "Edit Property" : "New Property"}
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Properties", href: "/properties" },
          { label: isEdit ? "Edit" : "New" },
        ]}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          {/* Basic Info */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Basic Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Name (English)"
                      fullWidth
                      {...register("nameEn")}
                      error={!!errors.nameEn}
                      helperText={errors.nameEn?.message}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Name (Arabic)"
                      fullWidth
                      {...register("nameAr")}
                      error={!!errors.nameAr}
                      helperText={errors.nameAr?.message}
                      dir="rtl"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Description (English)"
                      fullWidth
                      multiline
                      rows={4}
                      {...register("descriptionEn")}
                      error={!!errors.descriptionEn}
                      helperText={errors.descriptionEn?.message}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Description (Arabic)"
                      fullWidth
                      multiline
                      rows={4}
                      {...register("descriptionAr")}
                      error={!!errors.descriptionAr}
                      helperText={errors.descriptionAr?.message}
                      dir="rtl"
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Controller
                      name="type"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          select
                          label="Property Type"
                          fullWidth
                          error={!!errors.type}
                          helperText={errors.type?.message}>
                          <MenuItem value="apartment">Apartment</MenuItem>
                          <MenuItem value="villa">Villa</MenuItem>
                          <MenuItem value="townhouse">Townhouse</MenuItem>
                          <MenuItem value="penthouse">Penthouse</MenuItem>
                          <MenuItem value="duplex">Duplex</MenuItem>
                          <MenuItem value="land">Land</MenuItem>
                          <MenuItem value="commercial">Commercial</MenuItem>
                        </TextField>
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Developer ID"
                      fullWidth
                      {...register("developerId")}
                      error={!!errors.developerId}
                      helperText={errors.developerId?.message}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Status
                </Typography>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} select label="Status" fullWidth>
                      <MenuItem value="draft">Draft</MenuItem>
                      <MenuItem value="published">Published</MenuItem>
                      <MenuItem value="archived">Archived</MenuItem>
                    </TextField>
                  )}
                />
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Location
                </Typography>
                <TextField
                  label="City ID"
                  fullWidth
                  {...register("cityId")}
                  error={!!errors.cityId}
                  helperText={errors.cityId?.message}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="District ID"
                  fullWidth
                  {...register("districtId")}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Address (EN)"
                  fullWidth
                  {...register("addressEn")}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Address (AR)"
                  fullWidth
                  {...register("addressAr")}
                  dir="rtl"
                  sx={{ mb: 2 }}
                />
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <TextField
                      label="Latitude"
                      fullWidth
                      type="number"
                      {...register("latitude")}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="Longitude"
                      fullWidth
                      type="number"
                      {...register("longitude")}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Images */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Images
                </Typography>
                <ImageUploader
                  images={images}
                  onUpload={handleImageUpload}
                  onRemove={handleImageRemove}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Actions */}
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                onClick={() => navigate("/properties")}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={saving}>
                {saving ? (
                  <CircularProgress size={20} />
                ) : isEdit ? (
                  "Update Property"
                ) : (
                  "Create Property"
                )}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default PropertyFormPage;
