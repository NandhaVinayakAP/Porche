import { createSlice, createSelector } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: {}, // { [productId]: { product, qty } }
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items[product.id];
      state.items[product.id] = { product, qty: existing ? existing.qty + 1 : 1 };
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      delete state.items[id];
    },
    updateQty: (state, action) => {
      const { id, qty } = action.payload;
      if (qty <= 0) delete state.items[id];
      else if (state.items[id]) state.items[id].qty = qty;
    },
    clearCart: (state) => {
      state.items = {};
    }
  }
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;

export const selectCartList = createSelector(
  (state) => state.cart.items,
  (items) => Object.values(items)
);
export const selectCartCount = createSelector(selectCartList, (list) => list.reduce((a, i) => a + i.qty, 0));
export const selectCartTotal = createSelector(selectCartList, (list) => list.reduce((a, i) => a + i.qty * i.product.price, 0));

export default cartSlice.reducer;
