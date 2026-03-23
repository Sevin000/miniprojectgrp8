const registerUser = async (req, res) => {
    const { name, email, password, role, studentDetails, maintenanceDetails } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    // 🔹 MOCK MODE
    if (mongoose.connection.readyState !== 1) {
        if (mockUsers.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const newUser = {
            id: String(mockIdCounter),
            _id: String(mockIdCounter),
            name, email, password, role, studentDetails, maintenanceDetails
        };

        mockIdCounter++;
        mockUsers.push(newUser);

        return res.status(201).json({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            studentDetails: newUser.studentDetails,
            maintenanceDetails: newUser.maintenanceDetails,
            token: generateToken(newUser.id),
        });
    } // ✅ IMPORTANT: CLOSE THIS BLOCK

    // 🔹 REAL DB MODE
    if (role !== 'Maintenance' && role !== 'Student') {
        return res.status(403).json({ message: 'Invalid registration role' });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
        role,
        studentDetails,
        maintenanceDetails
    });

    if (user) {
        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            studentDetails: user.studentDetails,
            maintenanceDetails: user.maintenanceDetails,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};