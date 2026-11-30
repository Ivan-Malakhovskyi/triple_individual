import { Route, Routes } from "react-router";
import { useEffect, useState } from "react";
import { Layout } from "./components/Layout";
import HomeView from "./pages/HomeView";
import AuthorsView from "./pages/AuthorsView";
import * as bookShelfAPI from "./services/bookshelf-api";
import AuthorSubView from "./pages/AuthorSubView";
import BooksView from "./pages/BooksView";
import BookDetailsView from "./pages/BookDetailsView";
import TableView from "./pages/TableView";
import NotFoundView from "./pages/NotFoundView";
import AccountPage from "./pages/AccountPage";

const App = () => {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    bookShelfAPI.fetchAuthors().then(setAuthors);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomeView />} />

        <Route path="authors" element={<AuthorsView authors={authors} />} />

        <Route
          path="authors/:id"
          element={<AuthorSubView authors={authors} />}
        />

        <Route path="books" element={<BooksView />} />

        <Route
          path="books/:bookId"
          element={<BookDetailsView authors={authors} />}
        />

        <Route path="account" element={<AccountPage />} />

        <Route path="table" element={<TableView />}>
          <Route
            path="info"
            element={
              <div>
                <h2>Info</h2>
              </div>
            }
          />
        </Route>

        <Route path="*" element={<NotFoundView />} />
      </Route>
    </Routes>
  );
};

export default App;
