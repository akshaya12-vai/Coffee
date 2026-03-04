import { Box, Container, Grid, Typography, Button } from "@mui/material";
import aboutImage from "../assests/image.png"; // replace with your image

function About() {
  return (
    <Box sx={{ py: 10, backgroundColor: "#F5F5F5" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Image */}
          <Grid item xs={12}>
  <Box
    component="img"
    src={aboutImage}
    alt="About Coffee"
    fullwidth
    sx={{
      width: "190%",  
     // responsive width
      maxHeight: "500px",  // optional: limit height
      objectFit: "cover",  // scale image properly
      borderRadius: 2,     // rounded corners
      display: "block",    // ensures proper box display
      mx: "auto",          // center horizontally if smaller than container
    }}
  />
</Grid>


          {/* Right Text */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{ fontWeight: "bold", color: "#3E2723", mb: 3 }}
            >
              Our Story
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
              At Coffee House, we believe in crafting the perfect cup of coffee for every
              coffee lover. Our beans are ethically sourced from the best plantations
              around the world, roasted to perfection, and blended to create
              rich, aromatic flavors that awaken your senses.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, color: "#555" }}>
              From bean to cup, our passion is to provide a premium coffee experience
              that delights every morning and every sip.
            </Typography>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6D4C41",
                "&:hover": { backgroundColor: "#5D4037" },
                px: 4,
                py: 1.5,
              }}
            >
              Learn More
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default About;
