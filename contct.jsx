import { Box, Container, Grid, Typography, TextField, Button } from "@mui/material";

function Contact() {
    return (
        <Box sx={{ mt: 8, py: 8, backgroundColor: "#DFA15B" }}>
            <Container maxWidth="md">
                {/* Heading */}
                <Typography
                    variant="h4"
                    sx={{ fontWeight: "bold", mb: 4, textAlign: "center", color: "#3E2723" }}
                >
                    Contact Us
                </Typography>

                {/* Contact Form */}
                <Box component="form">
                    <Grid container spacing={4}>
                        {/* Name */}
                        <Box
                            sx={{
                                mt: 8,                       // margin top
                                mx: "auto",                   // center horizontally
                                textAlign: "center",          // center text
                                borderRadius: 2,              // rounded corners
                                boxShadow: "0 4px 10px ", // soft shadow with color
                                width: { xs: "100%", sm: "70%" },       // responsive width
                                p: 3,                         // padding
                                display: "flex",              // use flex for inner alignment
                                flexDirection: "column",      // stack children vertically
                                justifyContent: "center",     // vertical alignment
                                alignItems: "center",         // horizontal alignment
                                bgcolor: "#fff",              // white background for contrast
                            }}
                        >
                            {/* Your form or content goes here */}


                            <Typography variant="h5" gutterBottom>
                                Subscribe for Coffee Deals
                            </Typography>

                            {/* Form Box */}
                            <Box component="form" sx={{ mt: 2 }}>
                                {/* ✅ Added Grid container here for proper alignment */}
                                <Grid container spacing={2} justifyContent="center" alignItems="center">

                                    {/* Name Field */}
                                    {/* ❌ Changed `size={4}` → ✅ `item xs={12} sm={4}` */}
                                    <Grid size={12}>
                                        <TextField
                                            fullWidth
                                            placeholder="Enter your name"
                                            variant="outlined"
                                        />
                                    </Grid>

                                    {/* Email Field */}
                                    {/* ✅ Already correct but ensure xs={12} sm={4} */}
                                    <Grid size={12}>
                                        <TextField
                                            fullWidth
                                            placeholder="Enter your email"
                                            variant="outlined"
                                        />
                                    </Grid>

                                    {/* Optional Extra Field */}
                                    <Grid size={12} >
                                        <TextField
                                            fullWidth
                                            placeholder="Your favorite coffee"
                                            variant="outlined"
                                        />
                                    </Grid>


                                    <Grid size={12}>
                                        <TextField
                                            fullWidth
                                            label="Message"
                                            multiline
                                            rows={4}
                                            variant="outlined"
                                        />
                                    </Grid>

                                    {/* Submit Button */}
                                    <Grid item xs={12} sx={{ textAlign: "center" }}>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            sx={{
                                                px: 6,
                                                py: 1.5,
                                                backgroundColor: "#6D4C41",
                                                "&:hover": { backgroundColor: "#5D4037" },
                                            }}
                                        >
                                            Send Message
                                        </Button>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Box>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}

export default Contact;
