import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{
        backgroundColor: "var(--bg-body)",
        position: "relative"
      }}
    >
      <div style={{ width: "100%", maxWidth: "400px", zIndex: 1 }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
