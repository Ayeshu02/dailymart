import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { Box, TextField, Button, Typography } from "@mui/material";


const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (e) => { 
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      // 🔹 Firebase register
      await createUserWithEmailAndPassword(auth, email, password);

      // 🔹 EmailJS send email
      emailjs.send(
        "service_2aqj5ch",
        "template_022xb4e",
        {
          name: name,
          email: email
        },
        "16meg0rtTUc1BcIXd"
      );

      alert("Registration successful & Email sent ");
      navigate("/");

    } catch (error) {
      alert(error.message);
    }
  };

   return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f4f6f8",
      }}
    >
      <Box
        sx={{
          width: 360,
          p: 4,
          bgcolor: "white",
          borderRadius: 2,
          boxShadow: 4,
        }}
      >
        <Typography variant="h5" align="center" mb={2}>
          Create Account
        </Typography>

        <form onSubmit={handleRegister}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            required
          />

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{ mt: 2 }}
          >
            Register
          </Button>
        </form>

        <Typography align="center" mt={2} fontSize={14}>
          Already have an account?{" "}
          <span
            style={{ color: "#1976d2", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </Typography>
      </Box>
    </Box>
  );
};

export default Register;