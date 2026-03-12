// ==========================================
// DEYAR Admin — Image Uploader
// ==========================================

import React, { useCallback } from "react";
import {
  Box,
  Typography,
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";

interface ImageUploaderProps {
  images: string[];
  onUpload: (files: FileList) => void;
  onRemove: (index: number) => void;
  maxFiles?: number;
  accept?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onUpload,
  onRemove,
  maxFiles = 10,
  accept = "image/*",
}) => {
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer.files.length > 0) {
        onUpload(e.dataTransfer.files);
      }
    },
    [onUpload],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <Box>
      {/* Drop Zone */}
      <Box
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        sx={{
          border: "2px dashed",
          borderColor: "divider",
          borderRadius: 2,
          p: 3,
          textAlign: "center",
          cursor: "pointer",
          transition: "border-color 0.2s",
          "&:hover": { borderColor: "primary.main" },
          mb: 2,
        }}
        onClick={() => document.getElementById("admin-image-upload")?.click()}>
        <CloudUploadIcon
          sx={{ fontSize: 40, color: "text.secondary", mb: 1 }}
        />
        <Typography variant="body2" color="text.secondary">
          Drag & drop images here or click to browse
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Max {maxFiles} files. Accepted: {accept}
        </Typography>
        <input
          id="admin-image-upload"
          type="file"
          hidden
          multiple
          accept={accept}
          onChange={(e) => e.target.files && onUpload(e.target.files)}
        />
      </Box>

      {/* Preview */}
      {images.length > 0 && (
        <ImageList cols={4} rowHeight={120} gap={8}>
          {images.map((src, idx) => (
            <ImageListItem key={idx}>
              <img
                src={src}
                alt={`Upload ${idx + 1}`}
                loading="lazy"
                style={{ borderRadius: 8, objectFit: "cover", height: 120 }}
              />
              <ImageListItemBar
                position="top"
                actionIcon={
                  <IconButton
                    size="small"
                    sx={{ color: "white" }}
                    onClick={() => onRemove(idx)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                }
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)",
                  borderRadius: "8px 8px 0 0",
                }}
              />
            </ImageListItem>
          ))}
        </ImageList>
      )}
    </Box>
  );
};

export default ImageUploader;
