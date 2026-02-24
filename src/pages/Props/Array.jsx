import React from "react";
import abc from "../Props/";

const array = [
      {
            img: abc,
            fname: "sunaina",
            lname: "sharma",
      },
      {
            img: abc,
            fname: "abhay",
            lname: "sharma",
      },
      {
            img: abc,
            fname: "rahul",
            lname: "kumar",
      },
];

const Heading = ({ fname, lname, img }) => {
      return (
            <>
                  <img src={img} alt="profile" width="200" />
                  <h1>
                        {fname} {lname}
                  </h1>
            </>
      );
};

const Array = () => {
      return (
            <>
                  {array.map((item, index) => (
                        <Heading
                              key={index}
                              img={item.img}
                              fname={item.fname}
                              lname={item.lname}
                        />
                  ))}
            </>
      );
};

export default Array;
