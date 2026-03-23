const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Complaint = require('./models/Complaint');
const bcrypt = require('bcryptjs');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        await connectDB();

        await User.deleteMany();
        await Complaint.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        const users = [
            {
                name: 'System Admin',
                email: 'admin@university.edu',
                password: hashedPassword, // Manually hashed here to avoid schema pre-save hook running twice if not handled carefully, but let's trust schema hook or just format it as object and let create handle it? 
                // Actually, User.create triggers save middleware. So I should pass raw password if I use User.create.
                // But if I use insertMany, methods might not trigger?
                // Let's use User.create loop to be safe about hashing.
                role: 'Admin'
            },
            {
                name: 'John Warden',
                email: 'warden@university.edu',
                password: hashedPassword,
                role: 'Warden'
            },
            {
                name: 'Mike Maintenance',
                email: 'staff@university.edu',
                password: hashedPassword,
                role: 'Maintenance',
                maintenanceDetails: { skill: 'Electrical', phone: '9876543210' }
            },
            {
                name: 'Steve Plumber',
                email: 'plumber@university.edu',
                password: hashedPassword,
                role: 'Maintenance',
                maintenanceDetails: { skill: 'Plumbing', phone: '9876543211' }
            },
            {
                name: 'Alex Student',
                email: 'student@university.edu',
                password: hashedPassword,
                role: 'Student',
                studentDetails: { registerNumber: 'RA2111001', block: 'C-Block', room: '302' }
            }
        ];

        // Note: If I use `insertMany`, middleware `pre('save')` is NOT executed.
        // So I must provide hashed passwords manually or loop with `create`.
        // I already hashed it above (hashedPassword).

        await User.insertMany(users);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();
        await User.deleteMany();
        await Complaint.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
