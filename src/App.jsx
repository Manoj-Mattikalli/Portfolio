import React, { useState } from "react";
import Form from "./components/Form";
import Portfolio from "./components/Portfolio";

const App = () => {
  const [formData, setFormData] = useState(null);

  const resetForm = () => setFormData(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100 text-gray-800 transition-all duration-500">
      {!formData ? (
        <Form setFormData={setFormData} />
      ) : (
        <Portfolio data={formData} goBack={resetForm} />
      )}
    </div>
  );
};

export default App;
