"use client";

import { Box, Button, Typography, TextField } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SongCard from "../../components/SongCard";
import FilterBar from "../../components/FilterBar";
import {
  filterBySearch,
  filterBySinger,
  filterByLetter,
  filterByYearRange,
} from "../../utils/helpers";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function SongListPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { currentUser } = useSelector((s: RootState) => s.auth);
  const { songs } = useSelector((s: RootState) => s.songs);

  const userSongs = songs.filter((s) => s.userEmail === currentUser?.email);

  const [search, setSearch] = useState("");
  const [singerFilter, setSingerFilter] = useState("");
  const [letterFilter, setLetterFilter] = useState("");
  const [yearMin, setYearMin] = useState(1950);
  const [yearMax, setYearMax] = useState(2030);

  let filteredSongs = filterBySearch(userSongs, search);
  filteredSongs = filterBySinger(filteredSongs, singerFilter);
  filteredSongs = filterByLetter(filteredSongs, letterFilter);
  filteredSongs = filterByYearRange(filteredSongs, yearMin, yearMax);

  return (
    <ProtectedRoute>
      <Box p={3}>
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h4">Your Songs</Typography>
          <Button variant="contained" onClick={() => router.push("/songs/add")}>
            + Add Song
          </Button>
        </Box>

        <TextField
          label="Search Song"
          fullWidth
          sx={{ my: 3 }}
          onChange={(e) => setSearch(e.target.value)}
        />

        <FilterBar
          songs={userSongs}
          setSinger={setSingerFilter}
          setLetter={setLetterFilter}
          setYearMin={setYearMin}
          setYearMax={setYearMax}
        />

        <Box mt={3} display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={2}>
          {filteredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </Box>

        {filteredSongs.length === 0 && (
          <Typography textAlign="center" mt={5}>
            No songs found.
          </Typography>
        )}
      </Box>
    </ProtectedRoute>
  );
}
