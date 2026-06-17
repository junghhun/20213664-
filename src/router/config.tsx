import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import IntroPage from "../pages/intro/page";
import EventsPage from "../pages/events/page";
import FixtureDetailPage from "../pages/events/detail/page";
import CommunityPage from "../pages/community/page";
import TrustPage from "../pages/trust/page";
import LoginPage from "../pages/auth/login/page";
import SignupPage from "../pages/auth/signup/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/intro",
    element: <IntroPage />,
  },
  {
    path: "/events",
    element: <EventsPage />,
  },
  {
    path: "/events/:id",
    element: <FixtureDetailPage />,
  },
  {
    path: "/community",
    element: <CommunityPage />,
  },
  {
    path: "/trust",
    element: <TrustPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;