import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  product: {},
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    productListRequest: (state) => {
      state.loading = true;
    },
    productListSuccess: (state, action) => {
      state.loading = false;
      state.products = action.payload;
    },
    productListFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    productDetailsRequest: (state) => {
      state.loading = true;
    },
    productDetailsSuccess: (state, action) => {
      state.loading = false;
      state.product = action.payload;
    },
    productDetailsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    productReviewCreateRequest: (state) => {
      state.loading = true;
    },
    productReviewCreateSuccess: (state) => {
      state.loading = false;
      state.success = true;
    },
    productReviewCreateFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    productReviewCreateReset: (state) => {
      state.success = false;
    },
  },
});

export const {
  productListRequest,
  productListSuccess,
  productListFail,
  productDetailsRequest,
  productDetailsSuccess,
  productDetailsFail,
  productReviewCreateRequest,
  productReviewCreateSuccess,
  productReviewCreateFail,
  productReviewCreateReset,
} = productSlice.actions;
export default productSlice.reducer;
