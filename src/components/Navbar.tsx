"use client";

import { useSelector } from "react-redux";
import { useAuth } from "@/hooks/authHooks";
import { redirect } from "next/navigation";

export default function Navbar() {
  const { isAuthenticated, User } = useSelector((state: any) => state.user);
  const { logoutUser } = useAuth();

  async function logout() {
    await logoutUser();
    redirect("/");
  }

  return (
    <div className="navbar bg-[#fafafa] shadow-sm px-5">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">Mero School</a>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-24 md:w-auto"
        />
        {isAuthenticated && (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <span className="material-symbols-outlined">person</span>
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li role="button" onClick={async () => await logout()}>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
