import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import homeImg from "../assets/home2.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#F3E5F5" // lavender
      }}
    >
      <Typography
        variant="h3"
        sx={{ mb: 2, color: "#6A1B9A", fontWeight: "bold" }}
      >
        Welcome to DailyMart 🛍️
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Shop smart. Shop fast. Shop DailyMart.
      </Typography>

      {/* HOME IMAGE */}
      <img
        src={homeImg}
        alt="Home Banner"
        style={{
          width: "80%",
          maxWidth: "600px",
          borderRadius: "16px",
          marginBottom: "30px"
        }}
      />

      <Button
        variant="contained"
        color="secondary"
        onClick={() => navigate("/products")}
      >
        Shop Now
      </Button>
    </Box>
  );
};

export default Home;