"use server";

import AnimeCard, { AnimeProp } from "@/components/AnimeCard";

export const fetchAnime = async (page: number) => {
  const response = await fetch(
    `https://shikimori.one/api/animes?page=${page}&limit=8&order=popularity`
  );
  const animeData = await response.json();
  return animeData.map((item: AnimeProp, index:number) => (
          <AnimeCard key={item.id} anime={item} index={index} />
        ));
};
