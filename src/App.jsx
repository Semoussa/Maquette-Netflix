import Section from "./assets/Components/Section";

import filmsDataBase from "./assets/dataBase/films.json";

import { nanoid } from "nanoid";

import "./App.css";

function App() {
  // console.log(filmsDataBase);
  const id = nanoid();
  // console.log(id);

  return (
    <>
      <div className="container">
        {filmsDataBase.map(({ category, images }) => {
          // console.log(images);

          return (
            <Section
              title={category}
              key={`${id} ${category}`}
              images={images}
            />
          );
        })}
      </div>
    </>
  );
}

export default App;
