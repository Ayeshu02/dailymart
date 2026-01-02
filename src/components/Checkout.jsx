import { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cart }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    });
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

 const handleOrderConfirm = async () => {
  console.log("From DATA",formData);
  if (!formData.name || !formData.phone || !formData.address) {
    alert("Please fill all details");
    return;
  }

  const orderData = {
    customer: formData,
    items: cart,
    totalAmount
  };

  try {
    const res = await fetch("http://localhost:5000/api/users/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    const data = await res.json();

    if (res.ok) {
      alert("Order Placed Successfully ✅");
      navigate("/"); // success / home page
    } else {
      alert(data.message || "Order failed ");
    }
  } catch (error) {
    console.error("Order Error:", error);
    alert("Server error ");
  }
};

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Checkout
      </Typography>

      {/* USER DETAILS */}
      <TextField
        fullWidth
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Delivery Address"
        name="address"
        value={formData.address}
        multiline
        rows={3}
        onChange={handleChange}
        sx={{ mb: 3 }}
      />

      {/* PAYMENT METHOD */}
      <Typography variant="h6">Payment Method</Typography>

      <FormControl>
        <RadioGroup
          name="payment"
          value={formData.payment}
          onChange={handleChange}
        >
          <FormControlLabel value="UPI" control={<Radio />} label="UPI" />
          <FormControlLabel value="CARD" control={<Radio />} label="Card" />
          <FormControlLabel
            value="COD"
            control={<Radio />}
            label="Cash on Delivery"
          />
        </RadioGroup>
      </FormControl>

      {/* TOTAL */}
      <Typography sx={{ mt: 2, fontWeight: "bold" }}>
        Total Amount: ₹{totalAmount}
      </Typography>

      {/* CONFIRM BUTTON */}
      <Button
      type="button"
        fullWidth
        variant="contained"
        sx={{ mt: 3, backgroundColor: "#6A1B9A" }}
        onClick={handleOrderConfirm}

      >
        Confirm Order
      </Button>
    </Box>
  );
};

export default Checkout;