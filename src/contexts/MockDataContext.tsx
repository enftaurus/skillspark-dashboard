import { createContext, useContext, useState, ReactNode } from "react";

interface MockDataContextType {
  useMock: boolean;
  toggleMock: () => void;
}

const MockDataContext = createContext<MockDataContextType | null>(null);

export function MockDataProvider({ children }: { children: ReactNode }) {
  const [useMock, setUseMock] = useState(true);
  return (
    <MockDataContext.Provider value={{ useMock, toggleMock: () => setUseMock((v) => !v) }}>
      {children}
    </MockDataContext.Provider>
  );
}

export function useMockData() {
  const ctx = useContext(MockDataContext);
  if (!ctx) throw new Error("useMockData must be used within MockDataProvider");
  return ctx;
}
