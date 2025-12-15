'use client';

import { useState, useRef } from 'react';
import Papa from 'papaparse';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { importMembers } from '@/actions/members';

interface CSVUploadProps {
    onSuccess?: (count: number) => void;
}

export function CSVUpload({ onSuccess }: CSVUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [preview, setPreview] = useState<{ email: string; first_name: string }[] | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = (file: File) => {
        if (!file.name.endsWith('.csv')) {
            setMessage({ type: 'error', text: 'Please upload a CSV file.' });
            return;
        }

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const data = results.data as { email?: string; first_name?: string }[];

                // Validate required columns
                if (data.length === 0) {
                    setMessage({ type: 'error', text: 'The CSV file is empty.' });
                    return;
                }

                const firstRow = data[0];
                if (!('email' in firstRow) || !('first_name' in firstRow)) {
                    setMessage({
                        type: 'error',
                        text: 'CSV must have "email" and "first_name" columns.'
                    });
                    return;
                }

                // Filter valid rows
                const validRows = data.filter(
                    (row) => row.email && row.first_name
                ) as { email: string; first_name: string }[];

                if (validRows.length === 0) {
                    setMessage({ type: 'error', text: 'No valid rows found in the CSV.' });
                    return;
                }

                setPreview(validRows.slice(0, 5));
                setMessage(null);

                // Store full data for import
                (window as unknown as { csvData: typeof validRows }).csvData = validRows;
            },
            error: (error) => {
                setMessage({ type: 'error', text: `Failed to parse CSV: ${error.message}` });
            },
        });
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleImport = async () => {
        const data = (window as unknown as { csvData: { email: string; first_name: string }[] }).csvData;
        if (!data) return;

        setIsLoading(true);
        try {
            const result = await importMembers(data);
            if (result.error) {
                setMessage({ type: 'error', text: result.error });
            } else {
                setMessage({ type: 'success', text: result.success || 'Import successful!' });
                setPreview(null);
                onSuccess?.(result.count || 0);
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to import members.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            {/* Drop Zone */}
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`
          border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200
          ${isDragging
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}
        `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFile(file);
                    }}
                />
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-700">
                            Drop your CSV file here, or click to browse
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                            CSV must have &quot;email&quot; and &quot;first_name&quot; columns
                        </p>
                    </div>
                </div>
            </div>

            {/* Message */}
            {message && (
                <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                    {message.text}
                </div>
            )}

            {/* Preview */}
            {preview && (
                <Card>
                    <CardContent className="p-4">
                        <h4 className="font-medium text-gray-900 mb-3">
                            Preview ({(window as unknown as { csvData: unknown[] }).csvData?.length || 0} members)
                        </h4>
                        <div className="space-y-2">
                            {preview.map((row, i) => (
                                <div key={i} className="flex items-center gap-4 text-sm">
                                    <span className="text-gray-600">{row.first_name}</span>
                                    <span className="text-gray-400">{row.email}</span>
                                </div>
                            ))}
                            {preview.length < ((window as unknown as { csvData: unknown[] }).csvData?.length || 0) && (
                                <p className="text-xs text-gray-500">
                                    ...and {((window as unknown as { csvData: unknown[] }).csvData?.length || 0) - preview.length} more
                                </p>
                            )}
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Button onClick={handleImport} isLoading={isLoading}>
                                Import All Members
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setPreview(null);
                                    setMessage(null);
                                }}
                            >
                                Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
