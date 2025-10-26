import { useState, useEffect, useRef } from 'react';
import { ShowStylus, CloseWindow } from '../wailsjs/go/main/App'
import './App.css';

function App() {
    const [query, setQuery] = useState('');
    const [attachedFiles, setAttachedFiles] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [selectedModel, setSelectedModel] = useState('sonnet-4.5');
    const [showModelMenu, setShowModelMenu] = useState(false);
    const fileInputRef = useRef(null);

    const models = [
        { id: 'sonnet-4.5', name: 'Sonnet 4.5' },
        { id: 'gpt-4', name: 'GPT-4' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
        { id: 'claude-3-opus', name: 'Claude 3 Opus' }
    ];

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const handleFileSelect = (files) => {
        const newFiles = Array.from(files).map(file => ({
            name: file.name,
            size: file.size,
            type: file.type,
            file: file
        }));
        setAttachedFiles(prev => [...prev, ...newFiles]);
    };

    const handleFileInputChange = (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files);
        }
    };

    const removeFile = (index) => {
        setAttachedFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (!query.trim() && attachedFiles.length === 0) return;
        console.log('Query:', query);
        console.log('Files:', attachedFiles);
        console.log('Model:', selectedModel);

        await ShowStylus(query);
        // TODO: Call backend method to open browser with query
    };

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    const getModelName = () => {
        return models.find(m => m.id === selectedModel)?.name || 'Select Model';
    };

    const handleCancel = (e) => {
        if (e.key === 'Escape') {
            CloseWindow();
        }
    };

    return (
        <div
            className={`app-container ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onKeyDown={handleCancel}
        >
            <div className="input-section">
                <textarea
                    className="main-input"
                    placeholder="How can I help you today?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                            handleSubmit();
                        }
                    }}
                />

                {attachedFiles.length > 0 && (
                    <div className="files-bar">
                        {attachedFiles.map((file, index) => (
                            <div key={index} className="file-badge">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                                    <polyline points="13 2 13 9 20 9"/>
                                </svg>
                                <span className="file-badge-name">{file.name}</span>
                                <button className="file-badge-remove" onClick={() => removeFile(index)}>×</button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="bottom-bar">
                    <div className="bottom-left">
                        <button
                            className="icon-btn"
                            onClick={() => fileInputRef.current?.click()}
                            title="Attach files"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"/>
                                <line x1="5" y1="12" x2="19" y2="12"/>
                            </svg>
                            {attachedFiles.length > 0 && (
                                <span className="badge-count">{attachedFiles.length}</span>
                            )}
                        </button>

                        <button className="icon-btn" title="Settings">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="4" y1="21" x2="4" y2="14"/>
                                <line x1="4" y1="10" x2="4" y2="3"/>
                                <line x1="12" y1="21" x2="12" y2="12"/>
                                <line x1="12" y1="8" x2="12" y2="3"/>
                                <line x1="20" y1="21" x2="20" y2="16"/>
                                <line x1="20" y1="12" x2="20" y2="3"/>
                                <line x1="1" y1="14" x2="7" y2="14"/>
                                <line x1="9" y1="8" x2="15" y2="8"/>
                                <line x1="17" y1="16" x2="23" y2="16"/>
                            </svg>
                        </button>

                        <button className="icon-btn" onClick={toggleTheme} title="Recent">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"/>
                                <polyline points="12 6 12 12 16 14"/>
                            </svg>
                        </button>
                    </div>

                    <div className="bottom-right">
                        <div className="model-selector">
                            <button
                                className="model-btn"
                                onClick={() => setShowModelMenu(!showModelMenu)}
                            >
                                <span className="model-name">{getModelName()}</span>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"/>
                                </svg>
                            </button>

                            {showModelMenu && (
                                <div className="model-menu">
                                    {models.map(model => (
                                        <button
                                            key={model.id}
                                            className={`model-option ${selectedModel === model.id ? 'selected' : ''}`}
                                            onClick={() => {
                                                setSelectedModel(model.id);
                                                setShowModelMenu(false);
                                            }}
                                        >
                                            {model.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            className="submit-btn"
                            onClick={handleSubmit}
                            disabled={!query.trim() && attachedFiles.length === 0}
                            title="Submit (⌘+Enter)"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="19" x2="12" y2="5"/>
                                <polyline points="5 12 12 5 19 12"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileInputChange}
                style={{ display: 'none' }}
                multiple
            />

            {isDragging && (
                <div className="drop-overlay">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    <span>Drop files to attach</span>
                </div>
            )}
        </div>
    );
}

export default App
