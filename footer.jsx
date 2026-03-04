import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#3E2723",
        color: "#fff",
        mt: 10,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>

          {/* BRAND */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
              Coffee House
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Premium coffee blends, ethically sourced and freshly roasted for
              true coffee lovers.
            </Typography>
          </Grid>

          {/* LINKS */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
              Quick Links
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, cursor: "pointer" }}>
              Home
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, cursor: "pointer" }}>
              About
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, cursor: "pointer" }}>
              Contact
            </Typography>
          </Grid>

          {/* SOCIAL */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
              Follow Us
            </Typography>
            <Box>
              <IconButton sx={{ color: "#DFA15B" }}>
                <Facebook />
              </IconButton>
              <IconButton sx={{ color: "#DFA15B" }}>
                <Instagram />
              </IconButton>
              <IconButton sx={{ color: "#DFA15B" }}>
                <Twitter />
              </IconButton>
            </Box>
          </Grid>

        </Grid>

        {/* COPYRIGHT */}
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            mt: 4,
            opacity: 0.7,
          }}
        >
          © {new Date().getFullYear()} Coffee House. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
