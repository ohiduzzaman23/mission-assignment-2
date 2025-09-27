import React from "react";
import Container from "./Container";
import { toast } from "react-toastify";

const Cards = ({ issue, onAddTask }) => {
  const handleClick = () => {
    onAddTask(issue);
    toast(issue.status);
  };

  return (
    <Container>
      <div>
        <div
          className="bg-white rounded-sm shadow-sm p-5"
          onClick={handleClick}
        >
          <div className="flex justify-between">
            <h3 className="text-xl font-semibold">{issue.title}</h3>
            <button
              className={`font-semibold py-1 px-3 rounded-full ${
                issue.status == "Open"
                  ? "bg-[#B9F8CF] text-[#02A53B]"
                  : issue.status == "In-Progress"
                  ? "bg-[#F8F3B9] text-[#9C7700]"
                  : ""
              }`}
            >
              <i className="fa-solid fa-circle"></i> {issue.status}
            </button>
          </div>
          <p className="text-gray-600 py-2 text-left">{issue.description}</p>
          <div className="flex justify-between">
            <div className="flex gap-2">
              <p>#{issue.id}</p>
              <h6
                className={`font-bold ${
                  issue.priority == "High"
                    ? "text-[#F83044]"
                    : issue.priority == "Medium"
                    ? "text-[#FEBB0C]"
                    : issue.priority == "Low"
                    ? "text-[#02A53B]"
                    : ""
                }`}
              >
                {issue.priority && issue.priority.toUpperCase()} PRIORITY
              </h6>
            </div>
            <div className="flex gap-2">
              <p>{issue.customer}</p>
              <span>
                <i className="fa-regular fa-calendar"></i> {issue.createdAt}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Cards;
