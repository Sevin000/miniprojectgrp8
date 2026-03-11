import React from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
    const { user } = useAuth();

    if (!user) return <div className="p-8">Loading...</div>;

    return (
        <div className="p-8 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6 text-white">Profile</h1>

            {/* Profile Card */}
            <div className="bg-[#0f0f14] border border-gray-800 rounded-xl p-6 shadow-lg">

                {/* Basic Info */}
                <div className="mb-6">
                    <p className="text-gray-400 text-sm">Name</p>
                    <p className="text-lg font-semibold">{user.name}</p>

                    <p className="text-gray-400 text-sm mt-3">Email</p>
                    <p className="text-lg font-semibold">{user.email}</p>

                    <p className="text-gray-400 text-sm mt-3">Role</p>
                    <span className="inline-block mt-1 px-3 py-1 text-sm rounded-full bg-yellow-600/20 text-yellow-400">
                        {user.role}
                    </span>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-4"></div>

                {/* WARDEN DETAILS */}
                {user.role === "Warden" && (
                    <div>
                        <h2 className="text-lg font-semibold mb-3">Warden Access</h2>
                        <p className="text-gray-400 text-sm">Access Level</p>
                        <p>Hostel Management</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;