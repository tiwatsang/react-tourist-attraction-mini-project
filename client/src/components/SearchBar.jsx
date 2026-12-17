import React from "react";

function SearchBar({ word, onSearchChange }) {
  return (
    <div className="mb-12">
      <p className="text-gray-700 text-sm mb-2">ค้นหาที่เที่ยว</p>
      <input
        type="text"
        value={word}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        className="w-full border-b border-gray-300 pb-2 text-center outline-none focus:border-sky-500"
      />
    </div>
  );
}

export default SearchBar;
