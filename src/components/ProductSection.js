import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ProductCard from "./ProductCard";

export default function ProductSection({ title, products, addToCart }) {
  return (
    <Box sx={{ px: 3, mt: 4 }}>
      <Typography
        variant="h5"
        sx={{
          mb: 2,
          fontWeight: "bold",
          borderLeft: "5px solid #1976d2",
          pl: 1,
        }}
      >
        {title}
      </Typography>

      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={3} key={p.id}>
            <ProductCard product={p} addToCart={addToCart} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}