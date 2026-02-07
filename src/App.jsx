import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./Card";

import React from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [dev, setDev] = useState("");

  //local storage
  const localData = JSON.parse(localStorage.getItem("allUsers")) || []; //object => JSON
  
  const [allUsers, setUsers] = useState(localData);

  function formHandler(e) {
    e.preventDefault();
    console.log("form submitted :");

    const oldUsers = [...allUsers];
    oldUsers.push({ name, email, url, dev });
    console.log(oldUsers);

    setUsers(oldUsers);
    localStorage.setItem("allUsers", JSON.stringify(oldUsers));

    setName("");
    setEmail("");
    setUrl("");
    setDev("");
  }
  function deleteHandler(idx) {
    const copyUsers = [...allUsers];
    copyUsers.splice(idx, 1);
    setUsers(copyUsers);
    localStorage.setItem("allUsers", JSON.stringify(copyUsers));
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          formHandler(e);
        }}
      >
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          type="text"
          placeholder="enter name"
        />
        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="email"
          placeholder="enter email"
        />
        <input
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
          }}
          type="url"
          placeholder="enter url"
        />
        <input
          value={dev}
          onChange={(e) => {
            setDev(e.target.value);
          }}
          type="text"
          placeholder="enter role"
        />
        <button>Create card</button>
      </form>

      {allUsers.map((elem, idx) => {
        return (
          <div className="card" key={idx}>
            <img src={elem.url} alt="" />
            <h1>{elem.name}</h1>
            <h2>{elem.dev}</h2>
            <p>{elem.email}</p>
            <button
              onClick={() => {
                deleteHandler(idx);
              }}
              className="remove"
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
