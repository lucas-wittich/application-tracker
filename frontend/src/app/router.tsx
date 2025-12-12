import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./layout/AppLayout";
import { ApplicationsListPage } from "../features/applications/pages/ApplicationsListPage";
import { ApplicationDetailPage } from "../features/applications/pages/ApplicationDetailPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <ApplicationsListPage /> },
            { path: "applications/:id", element: <ApplicationDetailPage /> },
        ],
    },
]);
