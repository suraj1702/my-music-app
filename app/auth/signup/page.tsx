"use client";

import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../redux/store";
import { signup } from "../../../redux/slices/authSlice";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    dispatch(signup(form));
    router.push("/songs");
  };

  return (
    <Box display="flex" justifyContent="center" mt={10}>
      <Card sx={{ p: 4, width: 400 }}>
        <Typography variant="h5" mb={2} textAlign="center">
          Signup
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          fullWidth
          label="Name"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <TextField
          fullWidth
          label="Email"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          sx={{ mt: 2 }}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleSignup}>
          Signup
        </Button>

        <Button fullWidth sx={{ mt: 1 }} onClick={() => router.push("/auth/login")}>
          Already have an account?
        </Button>
      </Card>
    </Box>
  );
}
