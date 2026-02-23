import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import CharacterDetail from "./components/CharacterDetail";
import CharacterList from "./components/CharacterList";
import Navbar, {
  Favorit,
  Logo,
  Search,
  SearchResult,
} from "./components/Navbar";
import Loading from "./components/Loading.jsx";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import Modal from "./components/Modal.jsx";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("FAVORITE")) || [],
  );

  const handleSelectedId = (id) => {
    setSelectedId((prevId) => (prevId === id ? null : id));
    console.log(id);
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fechData() {
      try {
        setIsloading(true);
        const { data } = await axios.get(
          `https://rickandmortyapi.com/api/character?name=${query}`,
          { signal },
        );
        setCharacters(data.results.slice(0, 5));
      } catch (error) {
        if (axios.isCancel) {
          setCharacters([]);
          toast.error(error.response.data.error);
        }
        // if you want
      } finally {
        setIsloading(false);
      }
    }

    if (query.length < 3) {
      setCharacters([]);
      return;
    }
    fechData();

    return () => {
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    localStorage.setItem("FAVORITE", JSON.stringify(favorites));
  }, [favorites]);

  const handleDeleteFavourite = (id) => {
    setFavorites((preFav) => preFav.filter((char) => char.id !== id));
  };

  const handelAddFavoraites = (character) => {
    if (favorites.findIndex((item) => item.id === character.id) !== -1)
      return toast.error("This character is choosen once");
    setFavorites((prev) => [...prev, character]);
    toast.success(`Charater ${character.name} has been added`);
    console.log(character);
  };
  return (
    <div className="app">
      <Toaster />
      <Navbar>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <SearchResult numOfResult={characters.length} />
        <Favorit favorites={favorites} onDeleteFav={handleDeleteFavourite} />
      </Navbar>
      <Main>
        <CharacterList
          selectedId={selectedId}
          onSelectedId={handleSelectedId}
          characters={characters}
          isLoading={isLoading}
        />
        <CharacterDetail
          selectedId={selectedId}
          onAddFavorites={handelAddFavoraites}
        />
      </Main>
    </div>
  );
}

function Main({ children }) {
  return <div className="main">{children}</div>;
}
