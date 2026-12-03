import PwaStatus from "../components/PwaStatus";
import { NavLink, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <>
      <header className="site-header">
        <NavLink className="brand" to="/">
          Fragrance Layering Lab
        </NavLink>

        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/fragrances">Catalog</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/profile">My profile</NavLink>
          <NavLink to="/wardrobe">Wardrobe</NavLink>
          <NavLink to="/lab">Layering Lab</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
      </header>
      <PwaStatus />

      <main className="page">
        <Outlet />
      </main>
    </>
  );
}