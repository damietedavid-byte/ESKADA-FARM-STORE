import React, { createContext, useReducer, ReactNode, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS, IMG_HERO } from '../constants';

interface ProductState {
  products: Product[];
  heroImageUrl: string;
  error: string | null;
}

type ProductAction =
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'UPDATE_HERO_IMAGE'; payload: string }
  | { type: 'SET_ERROR'; payload: string | null };


const initialState: ProductState = {
  products: INITIAL_PRODUCTS,
  heroImageUrl: IMG_HERO,
  error: null,
};

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'UPDATE_PRODUCT': {
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    }
    case 'UPDATE_HERO_IMAGE': {
        return {
            ...state,
            heroImageUrl: action.payload,
        };
    }
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'SET_ERROR':
        return {
            ...state,
            error: action.payload,
        };
    default:
      return state;
  }
};

interface ProductContextProps {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

export const ProductContext = createContext<ProductContextProps>({
  state: initialState,
  dispatch: () => null,
});

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState, (initial) => {
    try {
      const localProducts = localStorage.getItem('eskadaProducts');
      const localHeroImage = localStorage.getItem('eskadaHeroImage');
      return {
          products: localProducts ? JSON.parse(localProducts) : initial.products,
          heroImageUrl: localHeroImage || initial.heroImageUrl,
          error: null,
      };
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eskadaProducts', JSON.stringify(state.products));
      localStorage.setItem('eskadaHeroImage', state.heroImageUrl);
      // If a save is successful, clear any existing error.
      if (state.error) {
        dispatch({ type: 'SET_ERROR', payload: null });
      }
    } catch (error) {
        let errorMessage = 'An unexpected error occurred. Could not save changes.';
        if (error instanceof DOMException && (error.name === 'QuotaExceededError' || error.code === 22)) {
             errorMessage = 'Could not save. Browser storage is full. Please use smaller images or clear other site data.';
        }
        console.error("Failed to save data to localStorage:", error);
        // Only dispatch if the error message is different, to avoid render loops.
        if (state.error !== errorMessage) {
            dispatch({ type: 'SET_ERROR', payload: errorMessage });
        }
    }
  }, [state.products, state.heroImageUrl]);


  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};