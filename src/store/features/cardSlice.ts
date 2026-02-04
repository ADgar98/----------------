import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface PostType {
  id: string;
  imageUrl: string;
  createdAt: string;
  description: string;
  isLiked: boolean;
  user: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
}

type initialStateType = {
  currentPost: PostType[] | [];
  isFavorit: boolean;
};

const initialState: initialStateType = {
  currentPost: [],
  isFavorit: false,
};

const cardSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setCurrentPosts: (state, action: PayloadAction<PostType[]>) => {
      state.currentPost = action.payload;
    },
    toggleFavorite: (state) => {
      state.isFavorit = !state.isFavorit;
    },
  },
});

export const { setCurrentPosts, toggleFavorite } = cardSlice.actions;
export const cardSliceReducer = cardSlice.reducer;
