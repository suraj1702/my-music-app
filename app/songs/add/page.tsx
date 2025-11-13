"use client";

import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSong } from "../../../redux/slices/songSlice";
import { RootState } from "../../../redux/store";
import { useRouter } from "next/navigation";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function AddSongPage() {
  const { currentUser } = useSelector((s: RootState) => s.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    singer: "",
    year: "",
    audioUrl: "",
  });

  const handleAdd = () => {
    dispatch(
      addSong({
        ...form,
        year: Number(form.year),
        userEmail: currentUser?.email!,
      })
    );
    router.push("/songs");
  };

  return (
    <ProtectedRoute>
      <Box display="flex" justifyContent="center" mt={5}>
        <Card sx={{ p: 4, width: 400 }}>
          <Typography variant="h5">Add New Song</Typography>

          <TextField
            label="Title"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <TextField
            label="Singer"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, singer: e.target.value })}
          />

          <TextField
            label="Year"
            type="number"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) =>
              setForm({ ...form, year: e.target.value })
            }
          />

          <TextField
            label="Audio URL (MP3 link)"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, audioUrl: e.target.value })}
          />

          <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleAdd}>
            Add Song
          </Button>
        </Card>
      </Box>
    </ProtectedRoute>
  );
}
