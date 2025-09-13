import { API_ENDPOINTS } from "@/api/apiConfig";
import axios from "axios";

export interface Message {
    messageID: number;
    messageSubject: string;
    messageBody: string;
    messageDate: string;
}

export const getAllMessages = async (): Promise<Message[]> => {
    try {
        const response = await axios.get<Message[]>(
            API_ENDPOINTS.GET_ALL_MESSAGE,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;
    } catch (error: unknown) {
        console.error("Error fetching messages:", error);
        return [];
    }
};
