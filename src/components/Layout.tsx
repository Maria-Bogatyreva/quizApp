import {Outlet} from "react-router-dom";

const Layout = () => {
  return (
    <>
      <div>Будущий Header</div>
      <Outlet />
      <div>Будущий Footer</div>
    </>
  )
}
export default Layout
