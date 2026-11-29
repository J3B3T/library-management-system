
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect
} from 'react';

const ReadingListContext = createContext(null);

const STORAGE_KEY = 'readingList';

// Restore the saved reading list
const getInitialState = () => {
  try {
    const savedList = localStorage.getItem(STORAGE_KEY);
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error('Failed to load reading list:', error);
    return [];
  }
};

// Reducer handles all reading list actions
const readingListReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.payload;

      // Prevent duplicate books
      const exists = state.some(
        (item) => item.id === book.id
      );

      if (exists) {
        return state;
      }

      return [...state, book];
    }

    case 'REMOVE_BOOK':
      return state.filter(
        (book) => book.id !== action.payload
      );

    case 'CLEAR_LIST':
      return [];

    default:
      return state;
  }
};

// Provider supplies reading list state to the application
export const ReadingListProvider = ({ children }) => {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialState
  );

  // Persist changes to localStorage
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(readingList)
    );
  }, [readingList]);

  const addBook = (book) => {
    dispatch({
      type: 'ADD_BOOK',
      payload: book
    });
  };

  const removeBook = (bookId) => {
    dispatch({
      type: 'REMOVE_BOOK',
      payload: bookId
    });
  };

  const clearList = () => {
    dispatch({
      type: 'CLEAR_LIST'
    });
  };

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        addBook,
        removeBook,
        clearList
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
};

// Custom hook for consuming the context
export const useReadingList = () => {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      'useReadingList must be used within ReadingListProvider'
    );
  }

  return context;
};
