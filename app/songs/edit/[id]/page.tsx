"use client";

import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editSong } from "../../../../redux/slices/songSlice";
import { RootState } from "../../../../redux/store";
import { useRouter, useParams } from "next/navigation";
import ProtectedRoute from "../../../../components/ProtectedRoute";

export default function EditSongPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();
  const { songs } = useSelector((s: RootState) => s.songs);

  const existing = songs.find((s) => s.id === id);

  const [form, setForm] = useState(existing);

  useEffect(() => {
    if (!existing) router.push("/songs");
  }, []);

  const handleSave = () => {
    dispatch(editSong(form!));
    router.push("/songs");
  };

  if (!form) return null;

  return (
    <ProtectedRoute>
      <Box display="flex" justifyContent="center" mt={5}>
        <Card sx={{ p: 4, width: 400 }}>
          <Typography variant="h5">Edit Song</Typography>

          <TextField
            label="Title"
            fullWidth
            sx={{ mt: 2 }}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <TextField
            label="Singer"
            fullWidth
            sx={{ mt: 2 }}
            value={form.singer}
            onChange={(e) => setForm({ ...form, singer: e.target.value })}
          />

          <TextField
            label="Year"
            fullWidth
            type="number"
            sx={{ mt: 2 }}
            value={form.year}
            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
          />

          <TextField
            label="Audio URL"
            fullWidth
            sx={{ mt: 2 }}
            value={form.audioUrl}
            onChange={(e) => setForm({ ...form, audioUrl: e.target.value })}
          />

          <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleSave}>
            Save Changes
          </Button>
        </Card>
      </Box>
    </ProtectedRoute>
  );
}
