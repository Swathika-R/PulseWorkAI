import React, { useContext } from "react";
import CollegeContext from "./CollegeContext";

function Resources() {
  const college = useContext(CollegeContext);

  return (
    <div>
      <h1>Resources</h1>
      <p>College: {college}</p>
    </div>
  );
}

export default Resources;