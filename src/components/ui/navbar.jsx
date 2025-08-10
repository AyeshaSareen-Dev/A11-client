import React, {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useTransition,
} from "react";
import { Link, useLocation, useNavigate } from "react-router";
import router from "../../routes/routes";
import { toast } from "react-toastify";
import TextAvatar from "./text-avatar";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import useAuth from "@/hooks/useAuth";
import SiteLogo from "./site-logo";
import { Package } from "lucide-react";
import { FaCogs } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, startSignout] = useTransition();

  // Theme state
  const [theme, setTheme] = useState(() => {
    // Initialize theme from localStorage or default to light
    return localStorage.getItem("theme") || "light";
  });

  // Apply theme to <html> element and persist in localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle theme between light and dark
  const handleThemeToggle = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }, []);

  const navLinks = useMemo(
    () =>
      router.routes
        .map((item) =>
          item.children.filter((item) => {
            if (item.isPrivate && !user) return false;
            return !!item.linkTitle;
          })
        )
        .flat(),
    []
  );

  const handleSignOut = useCallback(() => {
    startSignout(async () => {
      await signOut();
      toast.success("Signed out successfully");
      navigate("/");
    });
  }, [navigate, signOut]);

  return (
    <div className="bg-primary text-primary-content shadow-sm sticky top-0 z-50">
      <nav className="navbar px-4 max-w-7xl mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <button tabIndex={0} className="btn btn-outline lg:hidden">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={
                      location.pathname === link.path
                        ? "active border-b-2 border-green-500 rounded-none font-bold"
                        : ""
                    }
                  >
                    {link.linkTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link to="/" className="flex gap-1">
            <SiteLogo />
            <h2 className="text-2xl font-bold">BookTrip</h2>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={
                    location.pathname === link.path
                      ? "active border-b-2 border-green-500 rounded-none font-bold"
                      : ""
                  }
                >
                  {link.linkTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {!user && (
          <div className="navbar-end space-x-2">
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-success btn-sm text-white">
              Sign Up
            </Link>
          </div>
        )}

        {/* User Profile Dropdown */}
        {user && (
          <>
            <div className="navbar-end text-primary">
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="btn btn-outline btn-circle avatar"
                  data-tooltip-id="profile-tooltip"
                  data-tooltip-content={user.displayName}
                  data-tooltip-place="bottom"
                >
                  {user?.photoURL ? (
                    <div className="w-10 rounded-full">
                      <img
                        src={user.photoURL}
                        alt={user?.displayName}
                        className="bg-secondary-content"
                      />
                    </div>
                  ) : (
                    // @ts-ignore
                    <TextAvatar text={user.displayName} />
                  )}
                </label>
                <ul
                  tabIndex={0}
                  className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content border-secondary-content border bg-base-100 rounded-box w-52"
                >
                  <li className="px-2 gap-2 py-2 text-sm font-semibold">
                    <div className="flex justify-center mb-4">
                      {user.photoURL ? (
                        <div className="avatar">
                          <div className="w-16 h-16 rounded-full">
                            <img
                              src={user.photoURL}
                              alt={user.displayName}
                              className="object-cover bg-secondary-content"
                            />
                          </div>
                        </div>
                      ) : (
                        <TextAvatar
                          text={user.displayName}
                          className="w-16 h-16 shrink-0"
                        />
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <p>{user.displayName || "Not set"}</p>
                      <p>{user.email}</p>
                    </div>
                  </li>

                  <li className="mt-2">
                    <Link
                      to="/add-package"
                      className="btn btn-sm btn-info text-white text-xs"
                    >
                      <Package className="size-4" />
                      Add Package
                    </Link>
                  </li>

                  <li className="mt-2">
                    <Link
                      to="/my-package"
                      className="btn btn-sm btn-info text-white text-xs"
                    >
                      <FaCogs className="size-4" />
                      Manage My Packages
                    </Link>
                  </li>
                  {/* Theme toggle button */}
                  <div className="flex gap-1 items-center justify-between mt-2">
                    <p>Toggle Theme</p>
                    <input
                      type="checkbox"
                      className="toggle"
                      checked={theme === "dark"}
                      onChange={handleThemeToggle}
                    />
                  </div>
                  <li>
                    <button
                      className="btn btn-sm btn-info text-white mt-2"
                      onClick={() => {
                        navigate("/profile");
                      }}
                      disabled={loading}
                    >
                      View Profile
                    </button>
                  </li>
                  <li>
                    <button
                      className="btn btn-sm btn-error text-white mt-2"
                      onClick={handleSignOut}
                      disabled={loading}
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <Tooltip id="profile-tooltip" />
          </>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
