import Loading from "./components/home/Loading.jsx"
import HomePage from "./components/home/HomePage.jsx"
import { useContext } from "react";
import { LocationContext } from "./components/context/LocationContext.jsx";

function App() {

  const { location, error } = useContext(LocationContext);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (location.latitude === null) {
    return <Loading></Loading>;
  }


  return (
    <>
      <HomePage></HomePage>
    </>
  )
}

export default App;
