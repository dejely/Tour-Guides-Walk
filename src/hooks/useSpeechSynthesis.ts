import { useCallback, useEffect, useRef, useState } from "react";

type SpeechStatus = "idle" | "speaking" | "paused" | "unsupported";

export function useSpeechSynthesis() {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [status, setStatus] = useState<SpeechStatus>(() =>
    typeof window === "undefined" || !("speechSynthesis" in window) ? "unsupported" : "idle",
  );

  const stop = useCallback(() => {
    if (!("speechSynthesis" in window)) {
      setStatus("unsupported");
      return;
    }

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setStatus("idle");
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!("speechSynthesis" in window)) {
        setStatus("unsupported");
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-PH";
      utterance.rate = 0.92;
      utterance.pitch = 1;
      utterance.onstart = () => setStatus("speaking");
      utterance.onpause = () => setStatus("paused");
      utterance.onresume = () => setStatus("speaking");
      utterance.onend = () => {
        utteranceRef.current = null;
        setStatus("idle");
      };
      utterance.onerror = () => {
        utteranceRef.current = null;
        setStatus("idle");
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [],
  );

  const pause = useCallback(() => {
    if (!("speechSynthesis" in window)) {
      setStatus("unsupported");
      return;
    }

    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus("paused");
    }
  }, []);

  const resume = useCallback(() => {
    if (!("speechSynthesis" in window)) {
      setStatus("unsupported");
      return;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus("speaking");
    }
  }, []);

  useEffect(() => stop, [stop]);

  return {
    status,
    isSpeaking: status === "speaking",
    isPaused: status === "paused",
    speak,
    pause,
    resume,
    stop,
  };
}
