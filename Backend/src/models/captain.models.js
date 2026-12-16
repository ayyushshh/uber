import mongoose from "mongoose";
import { email, minLength, required, trim } from "zod/mini";

const captainSchema = new mongoose.Schema({
    name: {
        firstName: {
            type: String,
            required: true,
            trim: true,
            minLength: [3, "Name must be at least 3 characters long"],
            maxLength: [50, "Name must be at most 50 characters long"],
        },
        lastName: {
            type: String,
            required: true,
            trim: true,
            minLength: [3, "Name must be at least 3 characters long"],
            maxLength: [50, "Name must be at most 50 characters long"],
        }
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
        select: false
    },
    socketId: {
        type: String,
        trim: true,
        default: null
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'inactive'
    },
    vehicle: {
        color: {
            type: String,
            minlength: [3, 'Color must be at least 3 characters long'],
        },
        plate: {
            type: String,
            minlength: [3, 'Plate must be at least 3 characters long'],
        },
        capacity: {
            type: Number,
            min: [1, 'Capacity must be at least 1'],
        },
        vehicleType: {
            type: String,
            enum: ['car', 'bike', 'auto'],
        }
    },
    location: {
        ltd: {
            type: Number,
            default: 0
        },
        lng: {
            type: Number,
            default: 0
        }
    }
}, { timestamps: true });

const Captain = mongoose.model("Captain", captainSchema);
export default Captain;