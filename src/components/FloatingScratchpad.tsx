import React, { useState, useEffect, useRef } from "react";
import { StickyNote, ChevronDown, Copy, Check, Trash2, Plus, Sparkles, X, Mic, MicOff, Volume2 } from "lucide-react";

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

const SCRATCHPAD_STORAGE_KEY = "spark_transient_scratchpad_v1";

interface FloatingScratchpadProps {
  onSendToFollowup?: (notesText: string) => void;
}

export const FloatingScratchpad: React.FC<FloatingScratchpadProps> = ({
  onSendToFollowup,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [notes, setNotes] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(true);

  const recognitionRef = useRef<any>(null);

  // Check Web Speech API availability on mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSpeechSupported(false);
    }
  }, []);

  // Load transient scratchpad from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SCRATCHPAD_STORAGE_KEY);
      if (stored) {
        setNotes(JSON.parse(stored));
      } else {
        setNotes([
          "Ask about recommended books on leadership",
          "Follow up on mutual contact intro",
        ]);
      }
    } catch (e) {
      console.error("Failed to load scratchpad notes:", e);
    }
  }, []);

  // Toggle Voice Dictation
  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice dictation is not supported in this browser. Try Chrome, Edge, or Safari.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
    } else {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event: any) => {
          let transcript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          if (transcript) {
            setCurrentInput(transcript);
          }
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
        setIsListening(false);
      }
    }
  };

  // Save transient notes
  const saveNotes = (updated: string[]) => {
    setNotes(updated);
    try {
      localStorage.setItem(SCRATCHPAD_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save scratchpad notes:", e);
    }
  };

  const handleAddNote = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentInput.trim()) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const updated = [...notes, currentInput.trim()];
    saveNotes(updated);
    setCurrentInput("");
  };

  const handleDeleteNote = (index: number) => {
    const updated = notes.filter((_, i) => i !== index);
    saveNotes(updated);
  };

  const handleClearAll = () => {
    if (confirm("Clear all scratchpad notes?")) {
      saveNotes([]);
    }
  };

  const getAllText = () => notes.map((n) => `• ${n}`).join("\n");

  const handleCopyAll = () => {
    if (notes.length === 0) return;
    navigator.clipboard.writeText(getAllText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDraftFollowup = () => {
    if (notes.length === 0) return;
    if (onSendToFollowup) {
      onSendToFollowup(getAllText());
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 font-sans animate-fade-in">
      {/* Floating Toggle Button (When Closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#2C1A11] hover:bg-[#3D2619] text-[#FFFDF9] px-4 py-3 rounded-full shadow-2xl border border-[#4A3020] flex items-center gap-2.5 transition-all transform hover:scale-105 cursor-pointer group"
          title="Open Quick Scratchpad"
        >
          <div className="p-1.5 bg-[#FEF3C7] text-[#78350F] rounded-full border border-[#FDE68A] group-hover:rotate-12 transition-transform">
            <StickyNote className="w-4 h-4" />
          </div>
          <span className="text-xs font-black uppercase tracking-wider pr-1">
            Scratchpad
          </span>
          {notes.length > 0 && (
            <span className="bg-[#B45309] text-[#FFFDF9] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
              {notes.length}
            </span>
          )}
        </button>
      )}

      {/* Floating Scratchpad Window (When Open) */}
      {isOpen && (
        <div className="bg-[#FFFDF9] border border-[#2C1A11] rounded-3xl w-80 sm:w-96 shadow-2xl flex flex-col max-h-[500px] overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-[#2C1A11] text-[#FFFDF9] p-4 flex items-center justify-between border-b border-[#4A3020]">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#FEF3C7] text-[#78350F] rounded-lg border border-[#FDE68A]">
                <StickyNote className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-black text-sm text-[#FFFDF9]">
                  Chat Scratchpad
                </h3>
                <span className="text-[9px] uppercase tracking-wider text-[#FDE68A] block">
                  Quick Transient Notes
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[#E5D9CC] hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-[#3D2619]"
                title="Minimize Scratchpad"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body List */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1 max-h-72 bg-[#FAF6EE]">
            {notes.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs text-[#6B5344] font-medium">
                  No notes jot down yet.
                </p>
                <p className="text-[10px] text-[#6B5344]/70">
                  Type key thoughts or recommended book titles during your chat below.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {notes.map((note, index) => (
                  <div
                    key={index}
                    className="p-3 bg-white border border-[#E5D9CC] rounded-xl flex items-start justify-between gap-2 shadow-xs group"
                  >
                    <p className="text-xs text-[#2C1A11] leading-relaxed break-words font-sans">
                      {note}
                    </p>
                    <button
                      onClick={() => handleDeleteNote(index)}
                      className="p-1 text-[#6B5344]/50 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                      title="Remove note"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Add Input with Speech Dictation */}
          <div className="p-3 bg-white border-t border-[#E5D9CC] space-y-2">
            {isListening && (
              <div className="flex items-center gap-2 bg-[#FEF3C7] text-[#78350F] px-3 py-1.5 rounded-xl border border-[#FDE68A] text-[10px] font-extrabold animate-pulse">
                <Volume2 className="w-3.5 h-3.5 text-[#B45309] animate-bounce" />
                <span>Listening hands-free... Speak your note clearly</span>
              </div>
            )}

            <form onSubmit={handleAddNote} className="flex items-center gap-2">
              <input
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                placeholder={isListening ? "Listening to your voice..." : "Jot down or dictate a note..."}
                className="flex-1 p-2 bg-[#FAF6EE] border border-[#E5D9CC] rounded-xl text-xs text-[#2C1A11] focus:outline-none focus:border-[#2C1A11] font-sans"
              />

              <button
                type="button"
                onClick={toggleListening}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer shrink-0 ${
                  isListening
                    ? "bg-rose-600 text-white border-rose-700 animate-pulse shadow-md"
                    : "bg-[#FAF6EE] hover:bg-[#FEF3C7] text-[#6B5344] border-[#E5D9CC] hover:border-[#FDE68A]"
                }`}
                title={isListening ? "Stop Voice Dictation" : "Start Voice Dictation (Hands-free)"}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4 text-white" />
                ) : (
                  <Mic className="w-4 h-4 text-[#B45309]" />
                )}
              </button>

              <button
                type="submit"
                disabled={!currentInput.trim()}
                className="p-2.5 bg-[#2C1A11] hover:bg-[#3D2619] disabled:opacity-40 text-[#FFFDF9] rounded-xl cursor-pointer transition-all shrink-0"
                title="Add note item"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Actions Footer */}
          {notes.length > 0 && (
            <div className="p-3 bg-[#FAF6EE] border-t border-[#E5D9CC] flex items-center justify-between gap-2 text-[10px]">
              <button
                onClick={handleClearAll}
                className="text-rose-700 hover:text-rose-900 font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyAll}
                  className="px-2.5 py-1.5 bg-white border border-[#E5D9CC] hover:border-[#2C1A11] text-[#2C1A11] rounded-lg font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy All</span>
                    </>
                  )}
                </button>

                {onSendToFollowup && (
                  <button
                    onClick={handleDraftFollowup}
                    className="px-3 py-1.5 bg-[#B45309] hover:bg-[#78350F] text-[#FFFDF9] rounded-lg font-extrabold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                  >
                    <Sparkles className="w-3 h-3 text-[#FDE68A]" />
                    <span>Draft Note</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
