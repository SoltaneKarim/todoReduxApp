import React from "react";
import { Provider } from "react-redux";
import store from "./redux/Store";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: "20px" }}>
        <h1>Redux ToDo App</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
