import { useState } from "react";
import { TextField, Button, Container, Paper, Typography } from "@mui/material";

export default function Login({ onLogin }) {
  const [user, setUser] = useState({ email: "", password: "" });

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 10 }}>
        <Typography variant="h4" align="center">Login</Typography>

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => user.email && user.password && onLogin()}
        >
          Login
        </Button>
         <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => user.email && user.password && onLogin()}
        >
          sign up
        </Button>

      </Paper>
    </Container>
  );
}