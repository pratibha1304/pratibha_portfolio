"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Volume2 } from "lucide-react";

interface SpeechRecognitionEvent {
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface ISpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

export default function VoiceSearch() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState("");
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<ISpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as Record<string, new () => ISpeechRecognition>;
    const SpeechRecognition =
      win.SpeechRecognition ||
      win.webkitSpeechRecognition ||
      win.mozSpeechRecognition ||
      win.msSpeechRecognition;

    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        setFeedback("Listening...");
        setTranscript("");
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        if (event.results && event.results[0] && event.results[0][0]) {
          const resultText = event.results[0][0].transcript;
          setTranscript(resultText);
          handleVoiceCommand(resultText);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
        if (event.error === "no-speech") {
          setFeedback("No speech detected.");
        } else if (event.error === "not-allowed") {
          setFeedback("Microphone blocked. Enable it in settings.");
        } else {
          setFeedback(`Error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.error("SpeechRecognition initialization failed:", e);
      setSupported(false);
    }
  }, []);

  const toggleListening = () => {
    if (!supported) {
      alert("Speech recognition is not supported in this browser. Please try Google Chrome or MS Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        setFeedback("Initializing microphone...");
        recognitionRef.current?.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
        setFeedback("Failed to start recording.");
      }
    }
  };

  const handleVoiceCommand = (commandText: string) => {
    const cmd = commandText.toLowerCase().trim();
    setFeedback(`Heard: "${commandText}"`);

    // Navigation Commands
    if (cmd.includes("project") || cmd.includes("work") || cmd.includes("portfolio")) {
      setFeedback("Navigating to Projects...");
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (cmd.includes("skill") || cmd.includes("tech") || cmd.includes("abilities")) {
      setFeedback("Navigating to Skills...");
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (cmd.includes("milestone") || cmd.includes("achievement") || cmd.includes("award") || cmd.includes("trophy")) {
      setFeedback("Navigating to Achievements...");
      document.getElementById("trophies")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (cmd.includes("exp") || cmd.includes("work") || cmd.includes("job") || cmd.includes("employ")) {
      setFeedback("Navigating to Experience...");
      document.getElementById("guild-hall")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (cmd.includes("research") || cmd.includes("paper") || cmd.includes("lab")) {
      setFeedback("Navigating to Research Lab...");
      document.getElementById("the-lab")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (cmd.includes("about") || cmd.includes("head") || cmd.includes("home")) {
      setFeedback("Navigating to Inside My Head...");
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Forward unrecognized speech directly to RAG chatbot input field
    setFeedback(`Forwarding query to Inside My Head: "${commandText}"`);
    const inputEl = document.getElementById("rag_input") as HTMLInputElement;
    if (inputEl) {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      )?.set;
      nativeInputValueSetter?.call(inputEl, commandText);
      inputEl.dispatchEvent(new Event("input", { bubbles: true }));

      const form = inputEl.closest("form");
      if (form) {
        setTimeout(() => {
          form.requestSubmit();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }, 250);
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center space-x-3 select-none">
      {/* Microphone Action Button */}
      <button
        onClick={toggleListening}
        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 shadow-lg transition-all duration-300 transform active:scale-95 ${
          isListening
            ? "bg-[#B2D5E5] border-[#B2D5E5] text-[#161616] scale-110 shadow-[0_0_15px_rgba(178,213,229,0.6)]"
            : "bg-[#161616] border-[#C1583A] text-[#C1583A] hover:border-[#B2D5E5] hover:text-[#B2D5E5]"
        }`}
        title="Voice Command Agent"
      >
        {isListening ? <Volume2 className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
      </button>

      {/* Voice Status HUD Overlay */}
      {isListening && (
        <div className="bg-[#1F2634]/95 border border-[#B2D5E5] p-3 rounded-lg flex items-center space-x-3 shadow-xl backdrop-blur-sm max-w-xs md:max-w-md animate-fade-in text-[#E8E4D8]">
          {/* Animated Waveform Visualizer */}
          <div className="flex items-center space-x-1 h-8 px-1">
            <div className="wave-bar" />
            <div className="wave-bar" />
            <div className="wave-bar" />
            <div className="wave-bar" />
            <div className="wave-bar" />
          </div>
          <div className="flex flex-col space-y-0.5 font-mono text-[10px]">
            <span className="text-[#B2D5E5] font-bold">SPEECH_INPUT ACTIVE</span>
            <span className="text-[#E8E4D8]/80 truncate max-w-[180px]">{transcript || feedback}</span>
          </div>
        </div>
      )}

      {/* Temp feedback toast after hearing a command */}
      {!isListening && feedback && (
        <div className="bg-[#1F2634]/95 border border-[#C1583A]/45 p-2 px-3 rounded-lg font-mono text-[10px] text-[#E8E4D8] shadow-md backdrop-blur-xs">
          {feedback}
        </div>
      )}
    </div>
  );
}
