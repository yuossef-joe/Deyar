// ==========================================
// DEYAR Admin — Content Page Form (Create/Edit)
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
import { usePage, useCreatePage, useUpdatePage } from "../../hooks/use-queries";

const pageSchema = z.object({
  titleEn: z.string().min(2, "Title (EN) is required"),
  titleAr: z.string().min(2, "Title (AR) is required"),
  slug: z.string().min(2, "Slug is required"),
  contentEn: z.string().min(10, "Content (EN) is required"),
  contentAr: z.string().min(10, "Content (AR) is required"),
  metaTitleEn: z.string().optional(),
  metaTitleAr: z.string().optional(),
  metaDescriptionEn: z.string().optional(),
  metaDescriptionAr: z.string().optional(),
  status: z.string().default("draft"),
});

type PageFormData = z.infer<typeof pageSchema>;

const PageFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { data: pageData, isLoading: loadingPage } = usePage(id || "");
  const createPage = useCreatePage();
  const updatePage = useUpdatePage();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<PageFormData>({
    resolver: zodResolver(pageSchema),
    defaultValues: { status: "draft" },
  });

  useEffect(() => {
    if (pageData && isEdit) {
      reset({
        titleEn: pageData.titleEn,
        titleAr: pageData.titleAr,
        slug: pageData.slug,
        contentEn: pageData.contentEn,
        contentAr: pageData.contentAr,
        metaTitleEn: pageData.metaTitleEn || "",
        metaTitleAr: pageData.metaTitleAr || "",
        metaDescriptionEn: pageData.metaDescriptionEn || "",
        metaDescriptionAr: pageData.metaDescriptionAr || "",
        status: pageData.status,
      });
    }
  }, [pageData, isEdit, reset]);

  const onSubmit = async (data: PageFormData) => {
    setError("");
    try {
      if (isEdit && id) {
        await updatePage.mutateAsync({ id, data });
      } else {
        await createPage.mutateAsync(data);
      }
      navigate("/pages");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save page.");
    }
  };

  if (isEdit && loadingPage) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const saving = createPage.isPending || updatePage.isPending;

  return (
    <Box>
      <PageHeader
        title={isEdit ? "Edit Page" : "New Page"}
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Pages", href: "/pages" },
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
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Page Content
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Title (English)"
                      fullWidth
                      {...register("titleEn")}
                      error={!!errors.titleEn}
                      helperText={errors.titleEn?.message}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Title (Arabic)"
                      fullWidth
                      {...register("titleAr")}
                      error={!!errors.titleAr}
                      helperText={errors.titleAr?.message}
                      dir="rtl"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Slug"
                      fullWidth
                      {...register("slug")}
                      error={!!errors.slug}
                      helperText={errors.slug?.message}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Content (English)"
                      fullWidth
                      multiline
                      rows={8}
                      {...register("contentEn")}
                      error={!!errors.contentEn}
                      helperText={errors.contentEn?.message}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Content (Arabic)"
                      fullWidth
                      multiline
                      rows={8}
                      {...register("contentAr")}
                      error={!!errors.contentAr}
                      helperText={errors.contentAr?.message}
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
                  Settings
                </Typography>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Status"
                      fullWidth
                      sx={{ mb: 2 }}>
                      <MenuItem value="draft">Draft</MenuItem>
                      <MenuItem value="published">Published</MenuItem>
                    </TextField>
                  )}
                />
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  SEO
                </Typography>
                <TextField
                  label="Meta Title (EN)"
                  fullWidth
                  {...register("metaTitleEn")}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Meta Title (AR)"
                  fullWidth
                  {...register("metaTitleAr")}
                  dir="rtl"
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Meta Description (EN)"
                  fullWidth
                  multiline
                  rows={2}
                  {...register("metaDescriptionEn")}
                  sx={{ mb: 2 }}
                />
                <TextField
                  label="Meta Description (AR)"
                  fullWidth
                  multiline
                  rows={2}
                  {...register("metaDescriptionAr")}
                  dir="rtl"
                />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
              <Button variant="outlined" onClick={() => navigate("/pages")}>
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

export default PageFormPage;
