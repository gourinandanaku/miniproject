// ...existing code...
import React from "react";
import diseaseImg from "../images/disease.jpg";
import marketplaceImg from "../images/market.jpg";
import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
} from "@mui/material";

function Home() {
    const cards = [
        {
            title: "🌱 Crop Management",
            image:
                "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
        },
        {
            title: "🌦 Weather Tracking",
            image:
                "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
        },
        {
            title: "🦠 Disease Detection",
            image: diseaseImg,
        },
        {
            title: "🛒 Marketplace",
            image: marketplaceImg,
        },
    ];

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1523741543316-beb7fc7023d8')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
            }}
        >
            {/* Dark Overlay */}
            <Box
                sx={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.7)",
                    zIndex: 1,
                }}
            />

            {/* Content */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 2,
                    color: "white",
                    textAlign: "center",
                    px: 3,
                    py: 8,
                }}
            >
                <Typography variant="h3" fontWeight="bold">
                    Smart Farm Management 🌾
                </Typography>

                <Typography sx={{ mt: 2, mb: 4, fontSize: "18px" }}>
                    Monitor crops, track weather, detect diseases & sell products easily
                </Typography>

                <Button
                    variant="contained"
                    color="success"
                    sx={{ px: 4, py: 1.5, fontSize: "16px", borderRadius: "10px" }}
                >
                    Get Started
                </Button>

                {/* Cards Section */}
                <Grid
                    container
                    spacing={4}
                    justifyContent="center"
                    sx={{ mt: 6 }}
                >
                    {cards.map((card, index) => (
                        <Grid item xs={12} sm={6} md={3} key={index}>
                            <Card
                                sx={{
                                    height: "260px",
                                    aspectRatio: "1 / 1",
                                    borderRadius: "20px",
                                    overflow: "hidden",
                                    position: "relative",
                                    color: "white",
                                    display: "flex",
                                    alignItems: "flex-end",
                                    justifyContent: "center",
                                    textAlign: "center",
                                    transition: "0.4s",
                                    "&:hover": {
                                        transform: "scale(1.08)",
                                    },
                                }}
                            >
                                {/* Background Image */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        backgroundImage: `url(${card.image})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                />

                                {/* Overlay */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        background: "rgba(0,0,0,0.5)",
                                    }}
                                />

                                {/* Text */}
                                <CardContent
                                    sx={{
                                        position: "relative",
                                        fontWeight: "bold",
                                        fontSize: "18px",
                                    }}
                                >
                                    {card.title}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
}

export default Home;
