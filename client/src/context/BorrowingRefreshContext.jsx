import React, { createContext, useState, useContext } from 'react';

const BorrowingRefreshContext = createContext();

export const BorrowingRefreshProvider = ({ children }) => {
  const [refreshFlag, setRefreshFlag] = useState(false);

  const triggerRefresh = () => {
    setRefreshFlag(prev => !prev);
  };

  return (
    <BorrowingRefreshContext.Provider value={{ refreshFlag, triggerRefresh }}>
      {children}
    </BorrowingRefreshContext.Provider>
  );
};

export const useBorrowingRefresh = () => useContext(BorrowingRefreshContext);
