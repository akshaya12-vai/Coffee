import { Box, Typography, Button, Grid, Container, Card, CardContent, CardMedia, CardActions, TextField } from "@mui/material";
import heroImage from "../assests/hero.png";
import firstImage from "../assests/firstimage.png";
import secondImage from "../assests/secondimage.png";
import thirdImage from "../assests/thirdimage.png";


function Home() {
    return (
        // FULL WIDTH HERO BACKGROUND
        <>
            <Box
                sx={{
                    width: "100%",
                    minHeight: "90vh",
                    backgroundColor: "#3E2723",
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">

                        {/* LEFT CONTENT */}
                        <Grid size={6}>
                            <Typography
                                variant="h3"
                                sx={{ color: "#DFA15B", fontWeight: "bold" }}
                                gutterBottom
                            >
                                Wake Up to the Perfect Brew
                            </Typography>

                            <Typography
                                variant="body1"
                                sx={{ color: "white", mt: 2 }}
                            >
                                Discover our rich, aromatic coffee blends and elevate your daily ritual.
                            </Typography>

                            <Button
                                variant="contained"
                                sx={{
                                    mt: 3,
                                    px: 4,
                                    py: 1.5,
                                    backgroundColor: "#6D4C41",
                                    "&:hover": { backgroundColor: "#5D4037" },
                                }}
                            >
                                Explore coffee
                            </Button>
                        </Grid>

                        {/* RIGHT IMAGE */}
                        {/* RIGHT IMAGE */}
                        <Grid size={6}>
                            <Box
                                sx={{
                                    display: "flex",


                                }}
                            >
                                <Box
                                    component="img"
                                    src={heroImage}
                                    alt="Learning"
                                    sx={{
                                        width: "600px",      // fixed width
                                        height: "500px",     // fixed height
                                        maxWidth: "100%",    // makes it responsive on smaller screens
                                        objectFit: "cover",  // scale image properly without stretching
                                        borderRadius: 2,
                                    }}
                                />

                            </Box>
                        </Grid>

                    </Grid>
                </Container>

            </Box>



            {/* FEATURED COFFEE CARDS */}
            <Container maxWidth="lg" sx={{ mt: 8 }}>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 4, color: "#3E2723" }}>
                    Featured Coffee Blends
                </Typography>

                <Grid container spacing={4}>
                    {/* CARD 1 */}
                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3 }}>
                            <CardMedia
                                component="img"
                                height="200"
                                image={firstImage} // replace with coffee image
                                alt="Espresso Roast"
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h6" component="div">
                                    Espresso Roast
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    A rich and bold espresso blend with chocolatey notes.
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" variant="contained" sx={{ backgroundColor: "#6D4C41", "&:hover": { backgroundColor: "#5D4037" } }}>
                                    Buy Now
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>

                    {/* CARD 2 */}
                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3 }}>
                            <CardMedia
                                component="img"
                                height="200"
                                image={secondImage} // replace with another coffee image
                                alt="Morning Blend"
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h6" component="div">
                                    Morning Blend
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    A smooth, light coffee perfect for starting your day.
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" variant="contained" sx={{ backgroundColor: "#6D4C41", "&:hover": { backgroundColor: "#5D4037" } }}>
                                    Buy Now
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>

                    {/* CARD 3 */}
                    <Grid item xs={12} sm={6} md={4}>
                        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3 }}>
                            <CardMedia
                                component="img"
                                height="200"
                                image={thirdImage} // replace with another coffee image
                                alt="Dark Roast"
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h6" component="div">
                                    Dark Roast
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Bold and intense, for those who like strong coffee flavors.
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" variant="contained" sx={{ backgroundColor: "#6D4C41", "&:hover": { backgroundColor: "#5D4037" } }}>
                                    Buy Now
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                </Grid>
            </Container>

            

            {/* FOOTER */}


        </>

    );
}

export default Home;
