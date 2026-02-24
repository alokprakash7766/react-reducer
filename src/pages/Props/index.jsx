import React from "react";

const array = [
  {
    img: "logo512.png",
    fistName: "abc",
    lastName: "xyz",
  },
  {
    img: "logo192.png",
    fistName: "abc",
    lastName: "xyz",
  },
  {
    img: "logo512.png",
    fistName: "abc",
    lastName: "xyz",
  },
];

const Heading = ({ fistName, lastName, img }) => {
  return (
    <>
      <img src={img} alt="..." />{" "}
      <h1>
        {" "}
        {fistName} {lastName}{" "}
      </h1>{" "}
    </>
  );
};

const Map = () => {
  return (
    <>
      {/* {array.map((val, index, arr) => {
        console.log(val);
        return (
          <Heading
            fistName={val.fistName}
            lastname={val.lastName}
            img={val.img}
          />
        );
      })} */}
      {array.map((key) => {
        return (
          <Heading
            fistName={key.fistName}
            lastName={key.lastName}
            img={key.img}
          />
        );
      })}
    </>
  );
};

export default Map;