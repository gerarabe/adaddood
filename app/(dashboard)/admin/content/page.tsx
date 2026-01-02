'use client';

import { useState } from 'react';
import { Plus, Archive, FileText, CheckCircle, Trash2 } from 'lucide-react';

interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number; // Index of the correct option
}

interface Quiz {
    id: number;
    title: string;
    questions: number;
    status: 'Published' | 'Draft';
}

export default function ContentPage() {
    const [activeTab, setActiveTab] = useState<'content' | 'quizzes'>('quizzes');
    const [quizzes, setQuizzes] = useState<Quiz[]>([
        { id: 1, title: 'B1 Grammatik Grundlagen', questions: 10, status: 'Published' },
        { id: 2, title: 'Wortschatz Woche 3', questions: 15, status: 'Draft' },
    ]);

    const [isCreatorOpen, setIsCreatorOpen] = useState(false);
    const [newQuizTitle, setNewQuizTitle] = useState('');
    const [questions, setQuestions] = useState<Question[]>([
        { id: 1, text: '', options: ['', '', '', ''], correctAnswer: 0 }
    ]);

    const addQuestion = () => {
        setQuestions([
            ...questions,
            { id: Date.now(), text: '', options: ['', '', '', ''], correctAnswer: 0 }
        ]);
    };

    const updateQuestion = (index: number, field: keyof Question, value: any) => {
        const updated = [...questions];
        updated[index] = { ...updated[index], [field]: value };
        setQuestions(updated);
    };

    const updateOption = (qIndex: number, oIndex: number, value: string) => {
        const updated = [...questions];
        const newOptions = [...updated[qIndex].options];
        newOptions[oIndex] = value;
        updated[qIndex].options = newOptions;
        setQuestions(updated);
    };

    const saveQuiz = () => {
        const id = quizzes.length + 1;
        setQuizzes([...quizzes, {
            id,
            title: newQuizTitle,
            questions: questions.length,
            status: 'Draft'
        }]);
        setIsCreatorOpen(false);
        setNewQuizTitle('');
        setQuestions([{ id: 1, text: '', options: ['', '', '', ''], correctAnswer: 0 }]); // Reset
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Inhalte & Quizze</h1>
                <button
                    onClick={() => setIsCreatorOpen(true)}
                    className="bg-[var(--primary)] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[var(--primary-hover)] transition-colors"
                >
                    <Plus className="h-5 w-5" />
                    Neues Quiz erstellen
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-[var(--border)]">
                <button
                    onClick={() => setActiveTab('quizzes')}
                    className={`pb-3 px-1 relative ${activeTab === 'quizzes' ? 'text-[var(--primary)] font-medium' : 'text-[var(--muted-foreground)]'}`}
                >
                    Quizze
                    {activeTab === 'quizzes' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)]" />}
                </button>
                <button
                    onClick={() => setActiveTab('content')}
                    className={`pb-3 px-1 relative ${activeTab === 'content' ? 'text-[var(--primary)] font-medium' : 'text-[var(--muted-foreground)]'}`}
                >
                    Lernmaterialien
                    {activeTab === 'content' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[var(--primary)]" />}
                </button>
            </div>

            {activeTab === 'quizzes' && (
                <div className="grid gap-4">
                    {quizzes.map((quiz) => (
                        <div key={quiz.id} className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-[var(--muted)] rounded-lg flex items-center justify-center">
                                    <FileText className="h-5 w-5 text-[var(--muted-foreground)]" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{quiz.title}</h3>
                                    <p className="text-sm text-[var(--muted-foreground)]">{quiz.questions} Fragen</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`px-2 py-1 rounded text-xs leading-none ${quiz.status === 'Published' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'}`}>
                                    {quiz.status}
                                </span>
                                <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Bearbeiten</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Quiz Creator Modal - Full Screen Overlay */}
            {isCreatorOpen && (
                <div className="fixed inset-0 bg-[var(--background)] z-50 overflow-y-auto">
                    <div className="container max-w-4xl py-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold">Neues Quiz erstellen</h2>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setIsCreatorOpen(false)}
                                    className="px-4 py-2 hover:bg-[var(--muted)] rounded-md transition-colors"
                                >
                                    Abbrechen
                                </button>
                                <button
                                    onClick={saveQuiz}
                                    className="bg-[var(--primary)] text-white px-6 py-2 rounded-md hover:bg-[var(--primary-hover)] transition-colors font-medium"
                                >
                                    Quiz Speichern
                                </button>
                            </div>
                        </div>

                        <div className="space-y-8">
                            {/* Quiz Settings */}
                            <div className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-xl">
                                <label className="block text-sm font-medium mb-2">Quiz Titel</label>
                                <input
                                    type="text"
                                    value={newQuizTitle}
                                    onChange={(e) => setNewQuizTitle(e.target.value)}
                                    placeholder="z.B. Lektion 5 - Präteritum"
                                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                                />
                            </div>

                            {/* Questions */}
                            <div className="space-y-6">
                                {questions.map((q, qIndex) => (
                                    <div key={q.id} className="bg-[var(--card)] border border-[var(--border)] p-6 rounded-xl relative group">
                                        <button
                                            onClick={() => {
                                                const newQs = questions.filter((_, idx) => idx !== qIndex);
                                                setQuestions(newQs);
                                            }}
                                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>

                                        <div className="flex items-center gap-4 mb-4">
                                            <span className="bg-[var(--muted)] w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                                                {qIndex + 1}
                                            </span>
                                            <input
                                                type="text"
                                                value={q.text}
                                                onChange={(e) => updateQuestion(qIndex, 'text', e.target.value)}
                                                placeholder="Frage eingeben..."
                                                className="bg-transparent border-none text-lg font-medium focus:outline-none focus:ring-0 w-full placeholder:text-[var(--muted-foreground)]"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-12">
                                            {q.options.map((opt, oIndex) => (
                                                <div
                                                    key={oIndex}
                                                    className={`flex items-center gap-3 p-3 rounded-lg border ${q.correctAnswer === oIndex ? 'border-green-500 bg-green-500/5' : 'border-[var(--border)] bg-[var(--background)]'}`}
                                                >
                                                    <button
                                                        onClick={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                                                        className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${q.correctAnswer === oIndex ? 'border-green-500 text-green-500' : 'border-[var(--muted-foreground)]'}`}
                                                    >
                                                        {q.correctAnswer === oIndex && <div className="w-2.5 h-2.5 bg-current rounded-full" />}
                                                    </button>
                                                    <input
                                                        type="text"
                                                        value={opt}
                                                        onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                                        placeholder={`Antwortmöglichkeit ${oIndex + 1}`}
                                                        className="bg-transparent border-none w-full focus:outline-none text-sm"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={addQuestion}
                                className="w-full py-4 border-2 border-dashed border-[var(--border)] rounded-xl flex items-center justify-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all"
                            >
                                <Plus className="h-5 w-5" />
                                Weitere Frage hinzufügen
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
