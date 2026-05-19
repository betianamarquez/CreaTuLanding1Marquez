import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between" }}>
      <h2>MiTienda</h2>

      <ul style={{ display: "flex", gap: "10px" }}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;