export interface UnreadMessage {
    from: string;
    count: number;
    _id: string;
}

export interface User {
    _id: string;
    email: string;
    name: string;
    userAvatar: string | null;
    isOnline: boolean;
    lastSeen: Date | null;
    unreadMessages: Array<{
        from: string;
        count: number;
    }>;
    userType: string;
    companyName: string | null | undefined
    role: "admin" | "user" | undefined
}

export interface Message {
    _id: string;
    sender: User;
    recipient: User;
    content: string | null;
    attachments?: {
        url: string;
        name: string;
        type: string;
    }[];
    conversationId: string;
    createdAt: Date;
    updatedAt: Date
}

export interface ConversationDataResponse {
    messages: Message[]
    opponent: User
}

export default Message;
