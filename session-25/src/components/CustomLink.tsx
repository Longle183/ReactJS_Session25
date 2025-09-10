import React from "react";
import { Link } from "react-router-dom";

export default function CustomLink() {
  return (
    <div>
      <h2>Custom Link</h2>
      <Link to="/home-page">Đi tới HomePage</Link>
    </div>
  );
}