import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function ProductCard({ product, addToCart }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: 6,
        },
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{
          width: "100%",
          height: 180,
          objectFit: "cover",
        }}
      />

      <CardContent>
        <Typography variant="h6" noWrap>
          {product.title}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 1 }}>
          ₹{product.price}
        </Typography>

        <Button
          variant="contained"
          fullWidth
          sx={{
            borderRadius: 2,
            textTransform: "none",
          }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}