'use client';

import { useState, useCallback } from 'react';

export interface Message {
    id: string;
    agent_id: string;
    role: 'user' | 'assistant';
    content: string;
    metadata?: {
        model?: string;
        tokensUsed?: number;
        chunksRetrieved?: number;
        averageSimilarity?: number;
        sources?: string[];
        processingTimeMs?: number;
        error?: string;
    };
    created_at: string;
}

export interface SendMessageResponse {
    success: boolean;
    data: {
        userMessage: Message;
        assistantMessage: Message;
        metadata?: {
            processingTimeMs: number;
            chunksRetrieved: number;
            tokensUsed: number;
        };
    };
    error?: string;
    message?: string;
}

export interface ChatHistoryResponse {
    success: boolean;
    data: Message[];
    count: number;
}

export const useChat = (agentId: string | null) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /**
     * Fetch chat history for an agent
     */
    const fetchHistory = useCallback(async (limit: number = 50) => {
        if (!agentId) return;

        setLoading(true);
        setError(null);

        // Simulate network delay
        setTimeout(() => {
            setMessages([]); // Start empty for mock
            setLoading(false);
        }, 500);
    }, [agentId]);

    /**
     * Send a message and get RAG response
     */
    const sendMessage = useCallback(async (content: string): Promise<Message | null> => {
        if (!agentId || !content.trim()) return null;

        setSending(true);
        setError(null);

        // Create optimistic user message to show immediately
        const userMessage: Message = {
            id: `msg-${Date.now()}`,
            agent_id: agentId,
            role: 'user',
            content: content.trim(),
            created_at: new Date().toISOString(),
        };

        // Add user message immediately
        setMessages(prev => [...prev, userMessage]);

        // Mock AI Response
        return new Promise((resolve) => {
            setTimeout(() => {
                const assistantMessage: Message = {
                    id: `msg-ai-${Date.now()}`,
                    agent_id: agentId,
                    role: 'assistant',
                    content: "I'm a frontend mock agent. I don't have a backend brain right now, but I look great!",
                    created_at: new Date().toISOString(),
                };

                setMessages(prev => [...prev, assistantMessage]);
                setSending(false);
                resolve(assistantMessage);
            }, 1500);
        });
    }, [agentId]);

    /**
     * Clear chat history (local only)
     */
    const clearMessages = useCallback(() => {
        setMessages([]);
        setError(null);
    }, []);

    /**
     * Add a message to local state (for optimistic UI updates)
     */
    const addMessage = useCallback((message: Message) => {
        setMessages(prev => [...prev, message]);
    }, []);

    return {
        messages,
        loading,
        sending,
        error,
        fetchHistory,
        sendMessage,
        clearMessages,
        addMessage,
    };
};
