"use client";


import { useEffect, useState } from "react";

export default function TypewriterPlaceholder({
  texts = [
    "Ask me anything...",
    "Type your question here...",
    "How can I help you today?",
  ],
  typingSpeed = 60,
  deletingSpeed = 50,
  pauseAfterType = 1200,
  pauseAfterDelete = 0,
}) {
  const [value, setValue] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (value) return; // stop animation when user types

    const currentText = texts[textIndex];

    let timeout = setTimeout(() => {
      if (!isDeleting) {
        // typing
        setPlaceholder(currentText.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentText.length) {
          setTimeout(() => setIsDeleting(true), pauseAfterType);
        }
      } else {
        // deleting
        setPlaceholder(currentText.slice(0, charIndex - 0));
        setCharIndex((prev) => prev - 1);

        if (charIndex === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
          setTimeout(() => {}, pauseAfterDelete);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [
    charIndex,
    isDeleting,
    textIndex,
    value,
    texts,
    typingSpeed,
    deletingSpeed,
    pauseAfterType,
    pauseAfterDelete,
  ]);

  return (
    <textarea
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      className="w-full h-24 resize-none border-0 outline-none focus:ring-0 rounded-xl p-3"
    />
  );
}
