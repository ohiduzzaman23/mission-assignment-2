import React from "react";
import Container from "./Container";
import victor from "../assets/vector1.png";
import victor2 from "../assets/vector2.png";

const CountBox = ({ inProgressCount, resolvedCount }) => {
  return (
    <Container>
      {/* In-Progress Section */}
      <div className="grid grid-cols-2 gap-[20px] my-[50px] m-4">
        <div className="relative bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] rounded-md p-7 text-white h-[200px] flex flex-col items-center justify-center">
          <img className="absolute top-0 left-0" src={victor} alt="" />
          <img className="absolute top-0 right-0" src={victor2} alt="" />
          <h2 className="font-bold text-[25px] z-10">In-Progress</h2>
          <p className="font-semibold text-[60px] z-10">{inProgressCount}</p>
        </div>

        {/* Resolved Section */}
        <div className="relative bg-gradient-to-tr from-[#54CF68] to-[#00827B] rounded-md p-7 text-white h-[200px] flex flex-col items-center justify-center">
          <img className="absolute top-0 left-0" src={victor} alt="" />
          <img className="absolute top-0 right-0" src={victor2} alt="" />
          <h2 className="font-bold text-[25px]">Resolved</h2>
          <p className="font-semibold text-[60px]">{resolvedCount}</p>
        </div>
      </div>
    </Container>
  );
};

export default CountBox;
