import { createBrowserRouter } from "react-router";
import { Layout } from "./creator/Layout";
import { Dashboard } from "./creator/Dashboard";
import { PostEditor } from "./creator/PostEditor";
import { PostList } from "./creator/PostList";
import { Analytics } from "./creator/Analytics";
import { NotFound } from "./creator/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "create", Component: PostEditor },
      { path: "edit/:id", Component: PostEditor },
      { path: "posts", Component: PostList },
      { path: "analytics", Component: Analytics },
      { path: "*", Component: NotFound },
    ],
  },
]);
