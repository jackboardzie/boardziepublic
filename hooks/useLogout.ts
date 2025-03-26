"use client";
import {toast} from "react-hot-toast";

export const useLogout = (setAuthUser:(val:null)=>void) => {
        // Remove auth token from local storage
        localStorage.removeItem("authToken");

        // Remove auth token from cookies
        document.cookie = "authToken=;";

        // Check if token still exists in localStorage (indicating failure)
        if (localStorage.getItem("authToken")) {
            toast.error("Failed to Logout! Please try again...");
            return;
        }

        // Logout success
        setAuthUser(null);
        toast.success("Logged out successfully!");
        window.location.reload();
};
