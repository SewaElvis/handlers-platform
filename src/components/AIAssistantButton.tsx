import React, { useEffect, useState } from 'react';
import { ArrowRight, Bot, LoaderCircle, Send, X } from 'lucide-react';

interface AIAssistantButtonProps {
  setCurrentView: (view: string) => void;
}

interface AdvisorResponse {
  recommendation?: string;
  error?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const experienceLevels = [
  'Complete Beginner',
  'Some Experience',
  'Intermediate',
  'Advanced Professional'
];

export const AIAssistantButton: React.FC<AIAssistantButtonProps> = ({ setCurrentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [experience, setExperience] = useState(experienceLevels[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const getRecommendation = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const goals = question.trim();
    if (!goals || isLoading) return;

    setIsLoading(true);
    setError('');
    setQuestion('');
    setMessages((currentMessages) => [...currentMessages, { role: 'user', content: goals }]);

    try {
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goals, experience, history: messages.slice(-8) })
      });
      const data: AdvisorResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'The assistant could not respond. Please try again.');
      }

      const answer = data.recommendation?.trim();
      if (!answer) {
        throw new Error('The assistant returned an empty response. Please try again.');
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'assistant', content: answer.replace(/\*/g, '') }
      ]);
    } catch (requestError) {
      setError(requestError instanceof Error
        ? requestError.message
        : 'Unable to reach the assistant. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-assistant-widget">
      {isOpen && (
        <section
          id="handlers-ai-assistant"
          role="dialog"
          aria-labelledby="handlers-ai-assistant-title"
          className="ai-assistant-panel flex flex-col overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 bg-[#102743] p-4 text-white sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="handlers-ai-assistant-title" className="text-sm font-bold">
                  Handlers AI Assistant
                </h2>
                <p className="mt-1 text-xs text-blue-100">Get help choosing a program</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5" aria-live="polite">
            <p className="rounded-2xl rounded-tl-sm bg-blue-50 p-3 text-sm leading-relaxed text-slate-700">
              Hello! I’m Handlers AI. I can explain our programs, guide you around the platform, or help you choose a course. What would you like to know?
            </p>

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] whitespace-pre-line rounded-2xl p-3 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'ml-auto rounded-tr-sm bg-[#2563EB] text-white'
                    : 'rounded-tl-sm bg-blue-50 text-slate-700'
                }`}
              >
                {message.content}
                {message.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setCurrentView('courses');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Browse programs
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}

            {isLoading && (
              <p role="status" className="flex items-center gap-2 text-sm text-blue-700">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Handlers AI is thinking…
              </p>
            )}

            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                {error}
              </p>
            )}

          </div>

          <form onSubmit={getRecommendation} className="space-y-3 border-t border-slate-100 bg-white p-4 sm:p-5">
            <label htmlFor="handlers-ai-goals" className="sr-only">
              What would you like to learn?
            </label>
            <textarea
              id="handlers-ai-goals"
              required
              maxLength={1500}
              rows={3}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about courses, enrollment, or the academy…"
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:text-sm"
            />
            <div className="flex items-center gap-2">
              <label htmlFor="handlers-ai-experience" className="sr-only">
                Your experience level
              </label>
              <select
                id="handlers-ai-experience"
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                {experienceLevels.map((level) => <option key={level}>{level}</option>)}
              </select>
              <button
                type="submit"
                disabled={isLoading || !question.trim()}
                aria-label="Send question to Handlers AI"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading
                  ? <LoaderCircle className="h-5 w-5 animate-spin" />
                  : <Send className="h-5 w-5" />}
              </button>
            </div>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="handlers-ai-assistant"
        aria-label={isOpen ? 'Close Handlers AI Assistant' : 'Open Handlers AI Assistant'}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-xl ring-2 ring-white transition-transform hover:scale-105 hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
      >
        <Bot className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Ask AI</span>
      </button>
    </div>
  );
};
