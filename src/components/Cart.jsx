import {
  Button,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";


const Cart = ({ cart, increment, decrement, removeItem }) => {
  const navigate = useNavigate();

  const totalAmt = cart.reduce(
    (sum,item) => { const price = parseFloat(item.price);
                    const qty = Number(item.qty);
                     
                    if (isNaN(price) || isNaN(qty)) return sum;

                    return sum + price * qty; 
    }, 0);
    
  return (
    <>
      <Typography
        variant="h4"
        sx={{ mb: 3, color: "#6A1B9A", fontWeight: "bold" }}
      >
        🛒 Your Cart
      </Typography>

      {cart.length === 0 && (
        <Typography>Your cart is empty</Typography>
      )}

      {cart.map(item => (
        <Card
          key={item.id}
          sx={{
            display: "flex",
            mb: 2,
            backgroundColor: "#FFF9C4", // yellow
            borderRadius: 3
          }}
        >
          {/* IMAGE */}
          <CardMedia
            component="img"
            image={item.thumbnail}
            alt={item.title}
            sx={{ width: 120 }}
          />

          <CardContent sx={{ flex: 1 }}>
            <Typography variant="h6">{item.title}</Typography>
            <Typography color="text.secondary">
              ₹{item.price}
            </Typography>

            {/* Quantity Controls */}
            <Box sx={{ mt: 1 }}>
              <Button onClick={() => decrement(item.id)}>-</Button>
              <span style={{ margin: "0 10px" }}>{item.qty}</span>
              <Button onClick={() => increment(item.id)}>+</Button>
            </Box>

            {/* Total */}
            <Typography sx={{ mt: 1 }}>
              Total: ₹{item.price * item.qty}
            </Typography>

            {/* Remove */}
            <Button
              color="error"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* cart item*/}
            <hr />
            <h3>Total Amount: {totalAmt}</h3>

             <button onClick={() => navigate("/checkout")}
              style={{
              padding:"10px 20px",
              background:"yellow",
              color:"white",
              border:"none",
              cursor:"pointer",
              marginTop:"10px"
             }}>
            Buy Now
            </button>
    </>
  );
};

export default Cart;