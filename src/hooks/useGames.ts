import useData from "./useData";
import { Genre } from "./useGenres";

export interface Platform{
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
}



const useGames = (selectedGenre: Genre | null) => useData<Game>('/games', { params: { genres: selectedGenre?.id } }, [selectedGenre?.id])
// games hook passes the selected genre as a query string parameter to the data hook

export default useGames;