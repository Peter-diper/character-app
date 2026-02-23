import { XCircleIcon } from "@heroicons/react/16/solid";
import React from "react";

export default function Modal({ title, children, onOpen, open }) {
  if (!open) return null;

  return (
    <>
      <div className="backdrop" onClick={() => onOpen(false)}></div>
      <div className="modal">
        <div
          onClick={() => {
            onOpen(false);
          }}
          className="modal__header"
        >
          <h2 className="title">{title}</h2>
          <button>
            <XCircleIcon className="icon close" />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}
