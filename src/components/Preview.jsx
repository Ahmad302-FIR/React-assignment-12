import React from "react";

const Preview = ({ data }) => {
  return (
    <div className="bg-gray-100 p-6 rounded-xl w-full max-w-md">
      <h2 className="font-bold mb-3">Live Preview</h2>
      <p><strong>Name:</strong> {data.fullName}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Gender:</strong> {data.gender}</p>
    </div>
  );
};

export default Preview;