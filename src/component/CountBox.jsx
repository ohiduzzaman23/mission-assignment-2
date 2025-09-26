import React from "react";
import Container from "./Container";
import bgImage from "../assets/vector1.png";

const CountBox = ({ inProgressCount, resolvedCount }) => {
  return (
    <Container>
      <div className="grid grid-cols-2 gap-[20px] my-[50px] m-4">
        <div
          className="bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] rounded-md p-7 text-white h-[200px] flex flex-col items-center justify-center "
          // style={{ backgroundImage: `url(${bgImage})` }}
        >
          <h2 className="font-bold text-[25px]">In-Progress</h2>
          <p className="font-semibold text-[60px]">{inProgressCount}</p>
        </div>
        <div className="bg-gradient-to-tr from-[#54CF68] to-[#00827B] rounded-md p-7 text-white h-[200px] flex flex-col items-center justify-center">
          <h2 className="font-bold text-[25px]">Resolved</h2>
          <p className="font-semibold text-[60px]">{resolvedCount}</p>
        </div>
      </div>
    </Container>
  );
};

export default CountBox;
