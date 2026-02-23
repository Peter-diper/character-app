import { ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import axios from "axios";
import { TailChase } from "ldrs/react";
import "ldrs/react/TailChase.css";
import { ping } from "ldrs";
import toast, { Toaster } from "react-hot-toast";
ping.register();

export default function CharacterDetail({ selectedId, onAddFavorites }) {
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [episodes, setEpisodes] = useState();

  useEffect(() => {
    async function fechedData() {
      try {
        setIsLoading(true);
        const { data } = await axios.get(
          `https://rickandmortyapi.com/api/character/${selectedId}`,
        );
        setCharacter(data);

        const episodesId = data.episode.map((e) => e.split("/").at(-1));
        const { data: episodeDatas } = await axios.get(
          `https://rickandmortyapi.com/api/episode/${episodesId}`,
        );
        setEpisodes([episodeDatas].flat().slice(0, 6));
      } catch (err) {
        toast.error(err.response.data.error);
      } finally {
        setIsLoading(false);
      }
    }

    if (selectedId) fechedData();
  }, [selectedId]);

  if (isLoading) {
    return (
      <div
        style={{
          flex: 1,
          color: "#00b6ee",
          fontSize: "clamp(1rem,2.5vw,1.3rem)",
          transition: "all 200ms",
        }}
      >
        loading...
        {"    ‌ ‌ ‌  "}
        <TailChase size="22" speed="1.90" color="white" />
      </div>
    );
  }

  if (!character || !selectedId) {
    return (
      <p
        style={{
          flex: 1,
          color: "#00b6ee",
          fontSize: "clamp(1rem,2.5vw,1.3rem)",
          transition: "all 200ms",
          display: "flex",
          gap: ".5rem",
        }}
      >
        Please Select a Character{" "}
        <l-ping size="30" speed="1" color="white"></l-ping>
      </p>
    );
  }

  return (
    <div style={{ flex: 1 }}>
      <CharacterSubInfo character={character} onAddFavorites={onAddFavorites} />
      <EpisodesList episodes={episodes} />
    </div>
  );
}

function CharacterSubInfo({ character, onAddFavorites }) {
  return (
    <div className="character-detail">
      <img
        className="character-detail__img"
        src={character.image}
        alt={character.name}
      />
      <div className="character-detail__info">
        <h3 className="name">
          <span>{character.gender === "Male" ? "👨" : "👧"}</span>
          <span> {character.name}</span>
        </h3>
        <div className="info">
          <span
            className={`status ${character.status === "Dead" && "red"}`}
          ></span>
          <span>&nbsp; {character.status}</span>
          <span> {character.species}</span>
        </div>
        <div className="location">
          <p>Last know location:</p>
          <p>{character.location.name}</p>
        </div>
        <div className="actions">
          <button
            className="btn btn--primary"
            onClick={() => onAddFavorites(character)}
          >
            Add to Favorite
          </button>
        </div>
      </div>
    </div>
  );
}

function EpisodesList({ episodes }) {
  const [sortBy, setSortBy] = useState(true);
  let sortedEpisodes;

  if (sortBy) {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(a.created) - new Date(b.created),
    );
  } else {
    sortedEpisodes = [...episodes].sort(
      (a, b) => new Date(b.created) - new Date(a.created),
    );
  }

  return (
    <div className="character-episodes">
      <div className="title">
        <h2>List of Episodes: </h2>
        <button onClick={() => setSortBy((is) => !is)}>
          <ArrowUpCircleIcon
            className="icon"
            style={{
              transition: "all 400ms ",
              rotate: sortBy && "180deg",
            }}
          />
        </button>
      </div>
      <ul>
        {sortedEpisodes.map((item, index) => (
          <li key={item.id}>
            <div>
              {String(index + 1).padStart(2, 0)} - {item.episode} :{" "}
              <strong>{item.name}</strong>
            </div>
            <div className="badge badge--secondary">{item.air_date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
