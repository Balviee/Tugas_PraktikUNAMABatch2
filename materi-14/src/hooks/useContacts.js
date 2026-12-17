import { useEffect, useReducer, useState } from "react";

// ===================================
// 1. STATE AWAL
// ===================================

const initialState = {
  contacts: [],
  loading: true,
  error: null,
};

// ===================================
// 2. REDUCER
// ===================================

function contactReducer(state, action) {
  switch (action.type) {
    case "LOAD_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "LOAD_SUCCESS":
      return {
        ...state,
        contacts: action.payload,
        loading: false,
        error: null,
      };

    case "LOAD_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };

    case "EDIT_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id ? action.payload : contact,
        ),
      };

    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload,
        ),
      };

    default:
      return state;
  }
}

// ===================================
// 3. CUSTOM HOOK
// ===================================

function useContacts() {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  const [retryKey, setRetryKey] = useState(0);

  // Memuat data menggunakan fetch
  useEffect(() => {
    let dibatalkan = false;

    async function loadContacts() {
      dispatch({ type: "LOAD_START" });

      try {
        const response = await fetch("/contacts.json");

        if (!response.ok) {
          throw new Error(`Gagal memuat kontak. Status: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Format data kontak tidak valid.");
        }

        if (!dibatalkan) {
          dispatch({
            type: "LOAD_SUCCESS",
            payload: data,
          });
        }
      } catch (error) {
        if (!dibatalkan) {
          dispatch({
            type: "LOAD_ERROR",
            payload: error.message,
          });
        }
      }
    }

    loadContacts();

    // Cleanup saat effect dijalankan ulang atau komponen dilepas
    return () => {
      dibatalkan = true;
    };
  }, [retryKey]);

  // Mencoba memuat ulang data
  function retry() {
    setRetryKey((sebelumnya) => sebelumnya + 1);
  }

  return {
    state,
    dispatch,
    retry,
  };
}

export default useContacts;
