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

<<<<<<< HEAD
=======
                {/* STUDENT DETAILS */}
                {user.role === "Student" && user.studentDetails && (
                    <div>
                        <h2 className="text-lg font-semibold mb-3">Student Details</h2>

                        <p className="text-gray-400 text-sm">Register Number</p>
                        <p className="mb-2">{user.studentDetails.registerNumber}</p>

                        <p className="text-gray-400 text-sm">Block</p>
                        <p className="mb-2">{user.studentDetails.block}</p>

                        <p className="text-gray-400 text-sm">Room</p>
                        <p>{user.studentDetails.room}</p>
                    </div>
                )}

                {/* MAINTENANCE DETAILS */}
                {user.role === "Maintenance" && user.maintenanceDetails && (
                    <div>
                        <h2 className="text-lg font-semibold mb-3">Maintenance Details</h2>

                        <p className="text-gray-400 text-sm">Skill</p>
                        <p className="mb-2">{user.maintenanceDetails.skill}</p>

                        <p className="text-gray-400 text-sm">Phone</p>
                        <p>{user.maintenanceDetails.phone}</p>
                    </div>
                )}

>>>>>>> origin/main
                {/* WARDEN DETAILS */}
                {user.role === "Warden" && (
                    <div>
                        <h2 className="text-lg font-semibold mb-3">Warden Access</h2>
                        <p className="text-gray-400 text-sm">Access Level</p>
                        <p>Hostel Management</p>
                    </div>
                )}
<<<<<<< HEAD
=======

                {/* ADMIN DETAILS */}
                {user.role === "Admin" && (
                    <div>
                        <h2 className="text-lg font-semibold mb-3">Admin Access</h2>
                        <p className="text-gray-400 text-sm">Access Level</p>
                        <p>System Administrator</p>
                    </div>
                )}
>>>>>>> origin/main
            </div>
        </div>
    );
};

export default Profile;