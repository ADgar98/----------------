import { Outlet } from "react-router-dom";
import { Main } from "../components/Main/Main";

export const MainPage = () => {
  return (
    <>
      <Main />
      <Outlet />
    </>
  );
};
