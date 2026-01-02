import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid
} from "@mui/material";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          color: "#6A1B9A",
          fontWeight: "bold"
        }}
      >
        🛍️ Products
      </Typography>

      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card
              sx={{
                height: "100%",
                backgroundColor: "#F3E5F5", // lavender
                borderRadius: 3
              }}
            >
              {/* PRODUCT IMAGE */}
              <CardMedia
                component="img"
                height="180"
                image={product.thumbnail}
                alt={product.title}
              />

              <CardContent>
                <Typography variant="h6">
                  {product.title}
                </Typography>

                <Typography color="text.secondary">
                  ₹{product.price}
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    mt: 2,
                    backgroundColor: "#FBC02D", // yellow
                    color: "#000",
                    "&:hover": {
                      backgroundColor: "#F9A825"
                    }
                  }}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Products;