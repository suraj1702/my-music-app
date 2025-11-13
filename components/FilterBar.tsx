"use client";

import { Box, TextField, MenuItem, Typography } from "@mui/material";
import { Song } from "../types/Song";

export default function FilterBar({
  songs,
  setSinger,
  setLetter,
  setYearMin,
  setYearMax,
}: {
  songs: Song[];
  setSinger: Function;
  setLetter: Function;
  setYearMin: Function;
  setYearMax: Function;
}) { 
//   const singers = [...new Set((songs ?? []).map((s) => s.singer))];
  const singers = Array.from(new Set(songs?.map((s) => s.singer) ?? []));


  
  return (
    <Box display="flex" gap={2} mb={3}>
      {/* Singer Filter */}
      <TextField
        select
        label="Singer"
        sx={{ width: 200 }}
        onChange={(e) => setSinger(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        {singers.map((s, i) => (
          <MenuItem key={i} value={s}>
            {s}
          </MenuItem>
        ))}
      </TextField>

      {/* Alphabet Filter */}
      <TextField
        select
        label="A-Z"
        sx={{ width: 120 }}
        onChange={(e) => setLetter(e.target.value)}
      >
        <MenuItem value="">All</MenuItem>
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => (
          <MenuItem key={l} value={l}>
            {l}
          </MenuItem>
        ))}
      </TextField>

      {/* Year Range */}
      <TextField
        type="number"
        label="Year Min"
        sx={{ width: 120 }}
        defaultValue={1950}
        onChange={(e) => setYearMin(Number(e.target.value))}
      />

      <TextField
        type="number"
        label="Year Max"
        sx={{ width: 120 }}
        defaultValue={2030}
        onChange={(e) => setYearMax(Number(e.target.value))}
      />
    </Box>
  );
}
