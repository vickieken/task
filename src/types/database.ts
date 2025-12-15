export type MemberStatus = 'active' | 'unsubscribed';

export interface Member {
    id: string;
    email: string;
    first_name: string;
    status: MemberStatus;
    created_at: string;
    updated_at: string;
}

export interface EmailLog {
    id: string;
    subject: string;
    content: string;
    sent_at: string;
    recipients_count: number;
}

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export type Database = {
    graphql_public: {
        Tables: {
            [_ in never]: never;
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            graphql: {
                Args: {
                    operationName?: string;
                    query?: string;
                    variables?: Json;
                    extensions?: Json;
                };
                Returns: Json;
            };
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
    public: {
        Tables: {
            email_logs: {
                Row: {
                    content: string;
                    id: string;
                    recipients_count: number;
                    sent_at: string;
                    subject: string;
                };
                Insert: {
                    content: string;
                    id?: string;
                    recipients_count: number;
                    sent_at?: string;
                    subject: string;
                };
                Update: {
                    content?: string;
                    id?: string;
                    recipients_count?: number;
                    sent_at?: string;
                    subject?: string;
                };
                Relationships: [];
            };
            members: {
                Row: {
                    created_at: string;
                    email: string;
                    first_name: string;
                    id: string;
                    status: MemberStatus;
                    updated_at: string;
                };
                Insert: {
                    created_at?: string;
                    email: string;
                    first_name: string;
                    id?: string;
                    status: MemberStatus;
                    updated_at?: string;
                };
                Update: {
                    created_at?: string;
                    email?: string;
                    first_name?: string;
                    id?: string;
                    status?: MemberStatus;
                    updated_at?: string;
                };
                Relationships: [];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
};
