import { HeartIcon } from "@heroicons/react/24/outline";
import Modal from "./Modal";
import { Children, useState } from "react";
import { Character } from "./CharacterList";
import { TrashIcon } from "@heroicons/react/16/solid";

export default function Navbar({ children }) {
  return <div className="navbar">{children}</div>;
}

export function Logo() {
  return <div className="navbar__logo">logo🐉</div>;
}

export function Search({ query, setQuery }) {
  return (
    <input
      type="text"
      value={query}
      className="text-field"
      onChange={(e) => setQuery(e.target.value)}
      placeholder="search.."
    />
  );
}

export function SearchResult({ numOfResult }) {
  return <div className="navbar__result">Found {numOfResult} characters</div>;
}

export function Favorit({ favorites, onDeleteFav }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Modal open={isOpen} onOpen={setIsOpen} title={"List Of Favorites"}>
        {favorites.map((item) => (
          <Character item={item} key={item.id}>
            <TrashIcon
              className="icon red"
              onClick={() => onDeleteFav(item.id)}
            />
          </Character>
        ))}
      </Modal>
      <button className="heart" onClick={() => setIsOpen((is) => !is)}>
        <HeartIcon className="icon" />
        <span className="badge">{favorites.length}</span>
      </button>
    </div>
  );
}
