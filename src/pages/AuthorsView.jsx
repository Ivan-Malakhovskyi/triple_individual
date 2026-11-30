import { NavLink } from "react-router";
import PageHeading from "../components/PageHeading";

export default function AuthorsView({ authors }) {
  return (
    <>
      <PageHeading text="Автори" />

      {authors && (
        <ul>
          {authors.map(author => (
            <li key={author.id}>
              <NavLink to={`/authors/${author.id}`}>{author.name}</NavLink>
            </li>
          ))}
        </ul>
      )}
      <hr />
    </>
  );
}
