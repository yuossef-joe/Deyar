// ==========================================
// DEYAR Admin — Developer Form Page (Create/Edit)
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
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHeader from "../../components/common/PageHeader";
import ImageUploader from "../../components/common/ImageUploader";
import {
  useDeveloper,
  useCreateDeveloper,
  useUpdateDeveloper,
} from "../../hooks/use-queries";

const developerSchema = z.object({
  nameEn: z.string().min(2, "Name (EN) is required"),
  nameAr: z.string().min(2, "Name (AR) is required"),
  descriptionEn: z.string().optional(),
  descriptionAr: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
});

type DeveloperFormData = z.infer<typeof developerSchema>;

const DeveloperFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { data: developer, isLoading: loadingDev } = useDeveloper(id || "");
  const createDeveloper = useCreateDeveloper();
  const updateDeveloper = useUpdateDeveloper();

  const [logo, setLogo] = useState<string[]>([]);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DeveloperFormData>({
    resolver: zodResolver(developerSchema),
  });

  useEffect(() => {
    if (developer && isEdit) {
      reset({
        nameEn: developer.nameEn,
        nameAr: developer.nameAr,
        descriptionEn: developer.descriptionEn || "",
        descriptionAr: developer.descriptionAr || "",
        website: developer.website || "",
        email: developer.email || "",
        phone: developer.phone || "",
      });
      if (developer.logo) setLogo([developer.logo]);
    }
  }, [developer, isEdit, reset]);

  const onSubmit = async (data: DeveloperFormData) => {
    setError("");
    try {
      if (isEdit && id) {
        await updateDeveloper.mutateAsync({ id, data });
      } else {
        await createDeveloper.mutateAsync(data);
      }
      navigate("/developers");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save developer.");
    }
  };

  if (isEdit && loadingDev) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const saving = createDeveloper.isPending || updateDeveloper.isPending;

  return (
    <Box>
      <PageHeader
        title={isEdit ? "Edit Developer" : "New Developer"}
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Developers", href: "/developers" },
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
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Developer Information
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
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Description (Arabic)"
                      fullWidth
                      multiline
                      rows={4}
                      {...register("descriptionAr")}
                      dir="rtl"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Contact
                </Typography>
                <TextField
                  label="Website"
                  fullWidth
                  {...register("website")}
                  error={!!errors.website}
                  helperText={errors.website?.message}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Email"
                  fullWidth
                  {...register("email")}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{ mb: 2 }}
                />
                <TextField label="Phone" fullWidth {...register("phone")} />
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Logo
                </Typography>
                <ImageUploader
                  images={logo}
                  maxFiles={1}
                  onUpload={(files) => {
                    const url = URL.createObjectURL(files[0]);
                    setLogo([url]);
                  }}
                  onRemove={() => setLogo([])}
                />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                onClick={() => navigate("/developers")}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={saving}>
                {saving ? (
                  <CircularProgress size={20} />
                ) : isEdit ? (
                  "Update"
                ) : (
                  "Create"
                )}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default DeveloperFormPage;
