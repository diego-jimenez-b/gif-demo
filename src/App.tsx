import { useState } from "react";
import GifsList from "./components/GifsList/GifsList";
import MainHeader from "./components/MainHeader/MainHeader";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <MainHeader search={search} setSearch={setSearch} />
      <GifsList search={search} />
    </>
  );
}

export default App;
