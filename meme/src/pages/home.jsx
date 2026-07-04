import React from "react";
import MemeCard from "../components/Card";
import { useEffect, useState } from "react";
import { getAllMemes } from "../api/memes";

const HomePage = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    getAllMemes().then((memes) => setData(memes.data.memes));
  }, []);
  return (
    <div className="row">
      {data.map((el) => (
        <MemeCard title={el.name} img={el.url} />
      ))}
    </div>
  );
};

export default HomePage;
