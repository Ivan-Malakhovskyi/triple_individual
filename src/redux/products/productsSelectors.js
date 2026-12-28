import { createSelector } from "@reduxjs/toolkit";

export const selectIsModalOpen = state => state.products.isModalOpen;

export const selectProducts = state => state.products.items;

export const selectProductsSearch = state => state.products.search;
