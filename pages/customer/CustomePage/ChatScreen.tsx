import { getAllMessages, Message } from "@/service/userService/UserMessageService";
import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MailInbox() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMessages = async () => {
            setLoading(true);
            const data = await getAllMessages();
            setMessages(data);
            setLoading(false);
        };
        fetchMessages();
    }, []);

    const renderItem = ({ item }: { item: Message }) => (
        <TouchableOpacity style={styles.mailItem} activeOpacity={0.7}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.messageSubject[0]}</Text>
            </View>
            <View style={styles.mailContent}>
                <View style={styles.mailHeader}>
                    <Text style={styles.sender}>{item.messageSubject}</Text>
                    <Text style={styles.time}>{item.messageDate}</Text>
                </View>
                <Text style={styles.subject}>{item.messageBody}</Text>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#4CAF50" />
                <Text style={styles.loadingText}>Loading messages...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* 🔥 HEADER SECTION */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Inbox</Text>
                <TouchableOpacity>
                    <Feather name="search" size={22} color="#333" />
                </TouchableOpacity>
            </View>

            {/* MESSAGES LIST */}
            {messages.length > 0 ? (
                <FlatList
                    data={messages}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.messageID.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <Text style={styles.noMessages}>No messages found</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
        paddingHorizontal: 12,
        paddingTop: 50,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
        paddingVertical: 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#222",
    },
    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: "#666",
    },
    noMessages: {
        textAlign: "center",
        marginTop: 20,
        fontSize: 16,
        color: "#999",
    },
    mailItem: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginVertical: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    avatar: {
        width: 45,
        height: 45,
        borderRadius: 22,
        backgroundColor: "#4CAF50",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    avatarText: {
        color: "white",
        fontWeight: "700",
        fontSize: 18,
    },
    mailContent: {
        flex: 1,
        justifyContent: "center",
    },
    mailHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 2,
    },
    sender: {
        fontWeight: "600",
        fontSize: 16,
        color: "#222",
    },
    time: {
        fontSize: 12,
        color: "#888",
    },
    subject: {
        fontSize: 14,
        color: "#555",
        marginTop: 2,
        lineHeight: 18,
    },
});
