'use client';

import { useState } from 'react';

export interface Agent {
    id: string;
    user_id: string;
    name: string;
    type: 'website' | 'document';
    description: string;
    logo_url?: string;
    source_url?: string;
    vector_store_id?: string;
    metadata?: any;
    created_at: string;
    updated_at?: string;
}

export interface CreateAgentResponse {
    success: boolean;
    message: string;
    status: 'processing';
}

export interface UploadDocumentParams {
    file: File;
    name: string;
    description?: string;
}

const MOCK_AGENTS: Agent[] = [
    {
        id: '1',
        user_id: 'user_1',
        name: 'Documentation Bot',
        type: 'document',
        description: 'Assistant for internal technical documentation.',
        created_at: new Date().toISOString(),
    },
    {
        id: '2',
        user_id: 'user_1',
        name: 'Landing Page Support',
        type: 'website',
        description: 'Customer support agent for the marketing site.',
        source_url: 'https://askagent.ai',
        created_at: new Date().toISOString(),
    }
];

export const useAgents = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const uploadDocument = async ({ file, name, description }: UploadDocumentParams): Promise<CreateAgentResponse> => {
        setLoading(true);
        setError(null);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        setLoading(false);
        return {
            success: true,
            message: 'Agent created successfully',
            status: 'processing'
        };
    };

    const scrapeWebsite = async (url: string, name: string, description?: string): Promise<CreateAgentResponse> => {
        setLoading(true);
        setError(null);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        setLoading(false);
        return {
            success: true,
            message: 'Website scraping started',
            status: 'processing'
        };
    };

    const fetchAgents = async (): Promise<Agent[]> => {
        setLoading(true);
        setError(null);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        setLoading(false);
        return MOCK_AGENTS;
    };

    const deleteAgent = async (agentId: string): Promise<void> => {
        setLoading(true);
        setError(null);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        setLoading(false);
    };

    return {
        uploadDocument,
        scrapeWebsite,
        fetchAgents,
        deleteAgent,
        loading,
        error,
    };
};
