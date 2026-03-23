const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Electrical', 'Plumbing', 'Cleaning', 'Canteen', 'Internet/Network', 'Other (Personal Affairs)']
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Urgent'],
        default: 'Medium'
    },
    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'In Progress', 'Completed', 'Resolved', 'Rejected'],
        default: 'Pending'
    },
    room: {
        type: String,
        required: true
    },
    block: {
        type: String,
        required: true
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedWarden: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    assignedStaff: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    timeline: [{
        status: String,
        note: String,
        updatedBy: String,
        date: {
            type: Date,
            default: Date.now
        }
    }],
    notifiedStudent: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: function (doc, ret) {
            ret.id = ret._id;
            delete ret._id;
        }
    }
});

module.exports = mongoose.model('Complaint', complaintSchema);
