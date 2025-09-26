import React, { use, useState } from "react";
import Container from "./Container";
import Cards from "./Cards";
import CountBox from "./CountBox";
import { toast } from "react-toastify";

const IssuesManagement = ({ fetchPromise }) => {
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  const [taskStatus, setTaskStatus] = useState([]);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [resolvedTasks, setResolvedTasks] = useState([]);

  const handleAddTask = (issue) => {
    if (!taskStatus.some((task) => task.id === issue.id)) {
      setTaskStatus([...taskStatus, { id: issue.id, title: issue.title }]);
      setInProgressCount(inProgressCount + 1);

      // const updatedData = data.filter((item) => item.id !== issue.id);
      // setData(updatedData);
    }
  };

  const handleCompleteTask = (task) => {
    setTaskStatus(taskStatus.filter((t) => t.id !== task.id));
    setResolvedTasks([...resolvedTasks, task]);
    setInProgressCount(inProgressCount - 1);

    const updatedData = data.filter((item) => item.id !== task.id);
    setData(updatedData);

    toast("Complete!");
  };

  return (
    <div>
      <div>
        <CountBox
          data={data}
          inProgressCount={inProgressCount}
          resolvedCount={resolvedTasks.length}
        />
      </div>
      <Container>
        <div
          id="container"
          className="flex flex-col md:flex-row mx-4 md:mx-8 mb-10 gap-6"
        >
          <div className="w-full md:w-3/4">
            <h2 className="text-left font-bold text-2xl">Customer Tickets</h2>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.map((issue) => (
                <div key={issue.id}>
                  <Cards issue={issue} onAddTask={handleAddTask} />
                </div>
              ))}
            </div>
          </div>

          {/* Aside Section */}
          <div className="w-full md:w-1/4 text-left md:px-3">
            <div>
              <h2 className="text-2xl font-bold">Task Status</h2>
              {taskStatus.length === 0 ? (
                <p className="mt-3 text-gray-500">
                  Select a ticket to add to Task Status
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {taskStatus.map((task) => (
                    <div
                      key={task.id}
                      className="font-semibold bg-white p-3 rounded-sm"
                    >
                      <span>{task.title}</span>

                      <button
                        onClick={() => handleCompleteTask(task)}
                        className="mt-2 px-2 py-2 bg-[#02A53B] text-white text-sm rounded hover:bg-[#03832f] w-full"
                      >
                        Complete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5">
              <h2 className="text-2xl font-bold">Resolved Task</h2>
              {resolvedTasks.length > 0 ? (
                <ul className="mt-3 space-y-2 ">
                  {resolvedTasks.map((task) => (
                    <li
                      className="px-2 py-2 bg-[#E0E7FF] rounded-sm font-semibold"
                      key={task.id}
                    >
                      {task.title}
                      <p className="text-green-800 text-sm"></p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No resolved tasks yet.</p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default IssuesManagement;
