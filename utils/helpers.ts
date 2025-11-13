export const filterBySearch = (songs: any[], query: string) => {
  return songs.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.singer.toLowerCase().includes(query.toLowerCase())
  );
};

export const filterBySinger = (songs: any[], singer: string) => {
  if (!singer) return songs;
  return songs.filter((s) => s.singer === singer);
};

export const filterByLetter = (songs: any[], letter: string) => {
  if (!letter) return songs;
  return songs.filter((s) => s.title.startsWith(letter));
};

export const filterByYearRange = (songs: any[], min: number, max: number) => {
  return songs.filter((s) => s.year >= min && s.year <= max);
};
