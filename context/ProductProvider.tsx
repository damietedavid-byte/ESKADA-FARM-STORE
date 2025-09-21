import React, { createContext, useReducer, ReactNode, useEffect, useCallback } from 'react';
import { Product, CategoryPreviewData } from '../types';
import { 
  PRODUCTS as INITIAL_PRODUCTS, 
  IMG_HERO as INITIAL_HERO_IMG,
  CATEGORY_PREVIEWS as INITIAL_CATEGORY_PREVIEWS 
} from '../constants';

const LOCAL_STORAGE_KEY = 'eskadaProductState';

interface ProductState {
  products: Product[];
  heroImageUrl: string;
  categoryPreviews: CategoryPreviewData[];
}

type ProductAction =
  | { type: 'SET_STATE'; payload: ProductState }
  | { type: 'RESET_STATE' };

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload;
    case 'RESET_STATE':
      return getInitialState();
    default:
      return state;
  }
};

const getInitialState = (): ProductState => ({
  products: INITIAL_PRODUCTS,
  heroImageUrl: INITIAL_HERO_IMG,
  categoryPreviews: INITIAL_CATEGORY_PREVIEWS,
});

const loadState = (): ProductState => {
  try {
    const serializedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (serializedState === null) {
      return getInitialState();
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Could not load state from localStorage", err);
    return getInitialState();
  }
};

interface ProductContextProps {
  state: ProductState;
  setState: (newState: ProductState) => void;
  saveState: () => void;
  resetState: () => void;
}

export const ProductContext = createContext<ProductContextProps | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, loadState());

  const setState = (newState: ProductState) => {
    dispatch({ type: 'SET_STATE', payload: newState });
  };
  
  const saveState = useCallback(() => {
    try {
      const serializedState = JSON.stringify(state);
      localStorage.setItem(LOCAL_STORAGE_KEY, serializedState);
    } catch (err) {
      console.error("Could not save state to localStorage", err);
    }
  }, [state]);

  const resetState = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    dispatch({ type: 'RESET_STATE' });
  };

  return (
    <ProductContext.Provider value={{ state, setState, saveState, resetState }}>
      {children}
    </ProductContext.Provider>
  );
};