import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";

export default function CartDrawer({ open, setOpen, cart, total }) {
  return (
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
      <div style={{ width: 300, padding: 20 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          🛒 Your Cart
        </Typography>

        {cart.length === 0 ? (
          <Typography>No items added</Typography>
        ) : (
          cart.map((item) => (
            <div key={item.id} style={{ marginBottom: 10 }}>
              <Typography>{item.title}</Typography>
              <Typography variant="body2">
                ₹{item.price} × {item.qty}
              </Typography>
              <Divider sx={{ my: 1 }} />
            </div>
          ))
        )}

        <Typography sx={{ mt: 2, fontWeight: "bold" }}>
          Total: ₹{total}
        </Typography>

        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
          Checkout
        </Button>
      </div>
    </Drawer>
  );
}