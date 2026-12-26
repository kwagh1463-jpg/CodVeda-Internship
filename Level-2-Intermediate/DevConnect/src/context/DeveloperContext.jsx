
import { createContext, useContext, useState, useEffect } from "react";

const DeveloperContext = createContext();

export function DeveloperProvider({ children }) {
  const [selectedDeveloper, setSelectedDeveloper] = useState(() => {
    const savedDeveloper = localStorage.getItem("selectedDeveloper");

    return savedDeveloper ? JSON.parse(savedDeveloper) : null;
  });

  useEffect(() => {
    if (selectedDeveloper) {
      localStorage.setItem(
        "selectedDeveloper",
        JSON.stringify(selectedDeveloper)
      );
    } else {
      localStorage.removeItem("selectedDeveloper");
    }
  }, [selectedDeveloper]);

  return (
    <DeveloperContext.Provider
      value={{
        selectedDeveloper,
        setSelectedDeveloper
      }}
    >
      {children}
    </DeveloperContext.Provider>
  );
}

export function useDeveloper() {
  return useContext(DeveloperContext);
}
