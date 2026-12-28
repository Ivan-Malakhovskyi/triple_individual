import { createAsyncThunk } from "@reduxjs/toolkit";
import * as articlesAPI from "../../services/articlesServices";

export const getArticles = createAsyncThunk("articles/getArticles", () =>
  articlesAPI.getArticles(),
);

export const createArticle = createAsyncThunk(
  "articles/createArticle",
  (body) => articlesAPI.createArticle(body),
);

export const deleteArticle = createAsyncThunk("articles/deleteArticle", (id) =>
  articlesAPI.deleteArticleById(id),
);
