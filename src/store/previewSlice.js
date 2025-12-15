import { createSlice } from "@reduxjs/toolkit";

const previewSlice = createSlice({
  name: "preview",
  initialState: {
    selectedImages: [],
  },
  reducers: {
    addSelectedImage: (state, action) => {
      state.selectedImages.push(action.payload);
    },
    removeSelectedImage: (state, action) => {
      state.selectedImages = state.selectedImages.filter(
        (img) => img.id !== action.payload
      );
    },
    clearSelectedImages: (state) => {
      state.selectedImages = [];
    },
  },
});

export const { addSelectedImage, removeSelectedImage, clearSelectedImages } =
  previewSlice.actions;
export default previewSlice.reducer;
