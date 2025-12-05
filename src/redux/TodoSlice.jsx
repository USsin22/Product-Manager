import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "products",
  initialState: {
    nameInput: "",
    quantityInput: 1,
    products: [],
    editIndex: null,
  },
  reducers: {
    setNameInput: (state, action) => {
      state.nameInput = action.payload;
    },
    setQuantityInput: (state, action) => {
      state.quantityInput = action.payload;
    },
    setEditIndex: (state, action) => {
      
      state.editIndex = action.payload;
      
      if (action.payload !== null && state.products[action.payload]) {
        state.nameInput = state.products[action.payload].name;
        state.quantityInput = state.products[action.payload].quantity;
      }
    },
    addProduct: (state) => {
      if (state.nameInput.trim() === "") return;

      if (state.editIndex !== null) {
        const idx = state.editIndex;
        if (state.products[idx]) {
          state.products[idx].name = state.nameInput;
          state.products[idx].quantity = state.quantityInput;
        }
        state.nameInput = "";
        state.quantityInput = 1;
        state.editIndex = null;
      } else {
        state.products.push({ id: nanoid(), name: state.nameInput, quantity: state.quantityInput });
        state.nameInput = "";
        state.quantityInput = 1;
      }
    },
    incrementQuantity: (state, action) => {
      const product = state.products[action.payload];
      if (product) product.quantity++;
    },
    decrementQuantity: (state, action) => {
        const product = state.products[action.payload];
        if (product && product.quantity > 0) product.quantity--;
    },
    deleteProduct: (state, action) => {
      const removedIndex = action.payload;
      state.products = state.products.filter((_, index) => index !== removedIndex);
      
      if (state.editIndex !== null) {
        if (state.editIndex === removedIndex) {
          state.editIndex = null;
          state.nameInput = "";
        } else if (state.editIndex > removedIndex) {
          state.editIndex = state.editIndex - 1;
        }
      }
    },
  },
});

export const { setNameInput, setQuantityInput, setEditIndex, addProduct, incrementQuantity, decrementQuantity, deleteProduct } = todoSlice.actions;
export default todoSlice.reducer;
