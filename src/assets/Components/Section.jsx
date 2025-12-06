import { nanoid } from "nanoid";

const Section = ({ title, images }) => {
  return (
    <div className="section">
      <h3>{title}</h3>
      <div className="carroussel">
        {images.map((image) => {
          const id = nanoid();
          return (
            <div key={id}>
              <img src={image} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Section;
