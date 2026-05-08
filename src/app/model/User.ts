import mongoose, { Schema, Document } from "mongoose";

interface Message extends Document {
    content: string,
    createdAt: Date,
    isAccepting: boolean
}

const messageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
    isAccepting: {
        type: Boolean,
        default: true
    }
})


interface User extends Document {
    username: string,
    email: string,
    password: string,
    message: Message[]
}

const userSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    message: {
        type: [messageSchema],
        required: true,
    }
})

const User = mongoose.model<User>("User", userSchema);