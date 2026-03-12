// ==========================================
// DEYAR Admin — Page Header
// ==========================================

import React from "react";
import {
  Box,
  Typography,
  Button,
  Breadcrumbs,
  Link as MuiLink,
} from "@mui/material";
import { Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: Breadcrumb[];
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  breadcrumbs,
  actionLabel,
  actionHref,
  onAction,
}) => {
  return (
    <Box sx={{ mb: 3 }}>
      {breadcrumbs && (
        <Breadcrumbs sx={{ mb: 1 }}>
          {breadcrumbs.map((bc, i) =>
            bc.href && i !== breadcrumbs.length - 1 ? (
              <MuiLink
                key={i}
                component={Link}
                to={bc.href}
                underline="hover"
                color="text.secondary"
                sx={{ fontSize: "0.875rem" }}>
                {bc.label}
              </MuiLink>
            ) : (
              <Typography
                key={i}
                color="text.primary"
                sx={{ fontSize: "0.875rem" }}>
                {bc.label}
              </Typography>
            ),
          )}
        </Breadcrumbs>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
        <Typography variant="h4">{title}</Typography>
        {actionLabel && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            {...(actionHref
              ? { component: Link, to: actionHref }
              : { onClick: onAction })}>
            {actionLabel}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default PageHeader;
