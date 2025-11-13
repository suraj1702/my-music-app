"use client";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { Song } from "../types/Song";
import { deleteSong } from "../redux/slices/songSlice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

export default function SongCard({ song }: { song: Song }) {
  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <Card sx={{ p: 2 }}>
      <CardContent>
        <Typography variant="h6">{song.title}</Typography>
        <Typography>Singer: {song.singer}</Typography>
        <Typography>Year: {song.year}</Typography>

        <audio controls style={{ width: "100%", marginTop: 10 }}>
          <source src={song.audioUrl} type="audio/mpeg" />
        </audio>

        <Box mt={2} display="flex" gap={1}>
          <Button
            variant="contained"
            onClick={() => router.push(`/songs/edit/${song.id}`)}
          >
            Edit
          </Button>

          <Button
            variant="outlined"
            color="error"
            onClick={() => dispatch(deleteSong(song.id!))}
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
