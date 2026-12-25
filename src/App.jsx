import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Layout } from "./components/Layout";
import { AppBar } from "./components/AppBar";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { fetchTasks } from "./redux/operations";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <Layout>
      <AppBar />
      <TaskForm />
      <TaskList />
    </Layout>
  );
};

export default App;
