import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [] // { id, name, price, image, qty }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      // payload: { id, name, price, image }
      const item = state.items.find(i => i.id === action.payload.id)
      if (item) {
        item.qty += 1
      } else {
        state.items.push({ ...action.payload, qty: 1 })
      }
    },
    removeItem(state, action) {
      // payload: id
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    updateQuantity(state, action) {
      // payload: { id, qty }  (qty is new quantity)
      const item = state.items.find(i => i.id === action.payload.id)
      if (item) {
        item.qty = action.payload.qty
        if (item.qty <= 0) {
          state.items = state.items.filter(i => i.id !== action.payload.id)
        }
      }
    }
  }
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions
export default cartSlice.reducer
