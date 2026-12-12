import { createContext, useState } from "react";

export const GroupContext = createContext();

export function GroupProvider({ children }) {
  const [groups, setGroups] = useState([
    { id: 1, name: "AI Research", type: "Major", guide: "Dr. Kumar" },
    { id: 2, name: "Web Portal", type: "Mini", guide: "Prof. Sharma" },
  ]);

  return (
    <GroupContext.Provider value={{ groups, setGroups }}>
      {children}
    </GroupContext.Provider>
  );
}
