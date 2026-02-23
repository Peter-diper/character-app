import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import React from "react";
import Loading from "./Loading";

export default function CharacterList({
  characters,
  isLoading,
  onSelectedId,
  selectedId,
}) {
  return (
    <div className="characters-list">
      {isLoading ? (
        <Loading />
      ) : (
        characters.map((item) => (
          <Character key={item.id} item={item}>
            <button onClick={() => onSelectedId(item.id)} className="icon red">
              {" "}
              {selectedId === item.id ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </Character>
        ))
      )}
    </div>
  );
}

export function Character({ item, children }) {
  return (
    <div className="list__item">
      <img src={item.image} alt={item.name} />
      <CharacterName item={item} />
      <CharacterInfo item={item} />
      {children}
    </div>
  );
}

function CharacterName({ item }) {
  return (
    <h3 className="name">
      <span>{item.gender === "Male" ? "👨" : "👧"}</span>
      <span>{item.name}</span>
    </h3>
  );
}

function CharacterInfo({ item }) {
  return (
    <div className="list-item__info info">
      <span className={`status ${item.staus === "Dead" && "red"}`}></span>
      <span> {item.status}</span>
      <span>- {item.species}</span>
    </div>
  );
}
