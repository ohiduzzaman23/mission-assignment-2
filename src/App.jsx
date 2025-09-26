import { Suspense } from "react";
import "./App.css";
import { ToastContainer } from "react-toastify";
import Container from "./component/Container";
import CountBox from "./component/CountBox";
import Footer from "./component/Footer";
import IssuesManagement from "./component/IssuesManagement";
import Navbar from "./component/Navbar";

const fetchIssue = async () => {
  const result = await fetch("/data.json");
  return result.json();
};

function App() {
  const fetchPromise = fetchIssue();

  return (
    <>
      {/* Navbar Section */}
      <Navbar />

      {/* Banner Section */}

      {/* Card Section */}
      <Suspense fallback={"Loading..."}>
        <IssuesManagement fetchPromise={fetchPromise} />
      </Suspense>

      {/* Footer Section */}
      <div>
        <Footer />
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
