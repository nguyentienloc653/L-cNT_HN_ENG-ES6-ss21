import React, { Component } from "react";
import tailwindcss from "@tailwindcss/vite";
import Ex1 from "./compoment/Ex1";
import Ex2 from "./compoment/Ex2";
import Ex3 from "./compoment/Ex3";
import Ex4 from "./compoment/Ex4";
import Ex5 from "./compoment/Ex5";
import Ex6 from "./compoment/Ex6";
import Ex7 from "./compoment/Ex7";
import Ex8 from "./compoment/Ex8";

export default class App extends Component {
  render() {
    return (
      <div>
        <Ex1 />
        <Ex2 />
        <Ex3 />
        <Ex4 />
        <Ex5 />
        <Ex6 />
        <Ex7 />
        <Ex8 />
      </div>
    );
  }
}
