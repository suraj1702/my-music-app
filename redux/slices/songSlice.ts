"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Song } from "../../types/Song";
import { v4 as uuid } from "uuid";

interface SongState {
  songs: Song[];
}

const initialState: SongState = {
  songs:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("songs") || "[]")
      : [],
};

const songSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    addSong: (state, action: PayloadAction<Song>) => {
      const newSong = {
        ...action.payload,
        id: uuid(),
      };

      state.songs.push(newSong);
      localStorage.setItem("songs", JSON.stringify(state.songs));
    },

    editSong: (state, action: PayloadAction<Song>) => {
      const index = state.songs.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) {
        state.songs[index] = action.payload;
        localStorage.setItem("songs", JSON.stringify(state.songs));
      }
    },

    deleteSong: (state, action: PayloadAction<string>) => {
      state.songs = state.songs.filter((s) => s.id !== action.payload);
      localStorage.setItem("songs", JSON.stringify(state.songs));
    },
  },
});

export const { addSong, editSong, deleteSong } = songSlice.actions;
export default songSlice.reducer;
