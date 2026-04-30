"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type MessageType = "user" | "bot";

interface Message {
  id: string;
  type: MessageType;
  content: string;
}

type FormStep = "name" | "email" | "message" | "complete" | null;

const LEAD_KEYWORDS = [
  "quote",
  "price",
  "pricing",
  "cost",
  "contact",
  "team",
  "talk",
  "speak",
  "call",
  "email",
];

const QUICK_REPLIES = [
  "Custom Software?",
  "Get a Quote?",
  "Talk to the Team",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [formStep, setFormStep] = useState<FormStep>(null);
  const [leadData, setLeadData] = useState({ name: "", email: "" });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          type: "bot",
          content:
            "👋 Hi! I'm TomNerb's digital assistant. How can I help your business today?",
        },
      ]);
    }
  }, [isOpen, messages.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const checkForLeadKeywords = (text: string): boolean => {
    const lowerText = text.toLowerCase();
    return LEAD_KEYWORDS.some((keyword) => lowerText.includes(keyword));
  };

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Check for service-related queries
    if (
      lowerMessage.includes("service") ||
      lowerMessage.includes("what do you do") ||
      lowerMessage.includes("help")
    ) {
      return "We specialize in helping SMEs go digital! Our services include Custom Software Development, Digital Transformation, Business Management Systems, and Automation Tools. Which one interests you most?";
    }

    // Check for custom software
    if (
      lowerMessage.includes("custom software") ||
      lowerMessage.includes("software")
    ) {
      return "Our custom software solutions are tailored to your business needs. We build web apps, mobile apps, and internal tools. Would you like to discuss your specific requirements?";
    }

    // Check for quote/pricing
    if (
      lowerMessage.includes("quote") ||
      lowerMessage.includes("price") ||
      lowerMessage.includes("pricing") ||
      lowerMessage.includes("cost")
    ) {
      setFormStep("name");
      return "I'd be happy to help you get a quote! First, could you please tell me your name?";
    }

    // Check for team/contact
    if (
      lowerMessage.includes("team") ||
      lowerMessage.includes("talk") ||
      lowerMessage.includes("speak") ||
      lowerMessage.includes("call") ||
      lowerMessage.includes("email") ||
      lowerMessage.includes("contact")
    ) {
      setFormStep("name");
      return "I'd love to connect you with our team! Could you please share your name first?";
    }

    // Check for digital transformation
    if (
      lowerMessage.includes("digital") ||
      lowerMessage.includes("transform")
    ) {
      return "Digital transformation is our specialty! We help Cambodian SMEs modernize their operations, streamline processes, and embrace digital tools. What aspect of your business would you like to transform?";
    }

    // Check for automation
    if (
      lowerMessage.includes("automation") ||
      lowerMessage.includes("automate")
    ) {
      return "Automation tools can save you hours every week! We build solutions for workflow automation, data processing, and repetitive task elimination. What processes would you like to automate?";
    }

    // Check for about the company
    if (
      lowerMessage.includes("tomnerb") ||
      lowerMessage.includes("about") ||
      lowerMessage.includes("company") ||
      lowerMessage.includes("who are you")
    ) {
      return "TomNerb is a Cambodian startup based in Phnom Penh, dedicated to helping local SMEs go digital. We believe technology should be accessible to every business, big or small!";
    }

    // Default response
    return "That's interesting! Tell me more about your business needs, or if you'd prefer, I can connect you directly with our team. What's your email address?";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue.trim();
    setInputValue("");

    // Handle form flow
    if (formStep === "name") {
      setLeadData((prev) => ({ ...prev, name: currentInput }));
      setFormStep("email");
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: `Thanks ${currentInput}! Now, what's your email address so our team can reach out to you?`,
          },
        ]);
      }, 500);
      return;
    }

    if (formStep === "email") {
      setLeadData((prev) => ({ ...prev, email: currentInput }));
      setFormStep("message");
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: "Perfect! Lastly, please tell us briefly what you need help with:",
          },
        ]);
      }, 500);
      return;
    }

    if (formStep === "message") {
      setFormStep("complete");
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            type: "bot",
            content: `Thank you ${leadData.name}! We've received your message and will reach out to you at ${leadData.email} within 24 hours.`,
          },
        ]);
      }, 500);
      return;
    }

    // Check for lead keywords and generate response
    const hasLeadKeywords = checkForLeadKeywords(currentInput);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: generateAIResponse(currentInput),
      };
      setMessages((prev) => [...prev, botResponse]);

      // If no specific response triggered but keywords detected, start form flow
      if (hasLeadKeywords && formStep === null) {
        setFormStep("name");
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 2).toString(),
              type: "bot",
              content: "To get started, could you please tell me your name?",
            },
          ]);
        }, 1000);
      }
    }, 500);
  };

  const handleQuickReply = (reply: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: reply,
    };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      let botContent = "";
      switch (reply) {
        case "Custom Software?":
          botContent =
            "Our custom software solutions are built specifically for your business needs. From web applications to mobile apps, we create tools that fit your workflow perfectly. Would you like to discuss your project?";
          break;
        case "Get a Quote?":
          setFormStep("name");
          botContent =
            "I'd love to help you get a quote! Let's start with your name:";
          break;
        case "Talk to the Team":
          setFormStep("name");
          botContent =
            "Great! I'd be happy to connect you with our team. First, could you tell me your name?";
          break;
        default:
          botContent =
            "Let me connect you with our team directly — what's your email?";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: botContent,
        },
      ]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl ${
          isOpen
            ? "bg-[#6B6860] rotate-90"
            : "bg-[#7C9E8A] hover:bg-[#6B8E7A]"
        }`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-[#FAF7F2] rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-[#7C9E8A] px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm font-[var(--font-dm-sans)]">
                TomNerb Assistant
              </h3>
              <p className="text-white/80 text-xs">Online</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Close chat"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="h-[320px] overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed font-[var(--font-dm-sans)] ${
                  message.type === "user"
                    ? "bg-[#7C9E8A] text-white rounded-br-md"
                    : "bg-[#F2EDE5] text-[#1C1C1A] rounded-bl-md"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}

          {/* Quick Reply Buttons */}
          {messages.length === 1 && formStep === null && (
            <div className="flex flex-wrap gap-2 pt-2">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="px-3 py-1.5 bg-[#F2EDE5] hover:bg-[#7C9E8A] hover:text-white text-[#1C1C1A] text-xs rounded-full transition-colors border border-[#7C9E8A]/30 font-[var(--font-dm-sans)]"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#F2EDE5] border-t border-[#7C9E8A]/10">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2.5 bg-white rounded-full text-sm text-[#1C1C1A] placeholder:text-[#6B6860]/60 focus:outline-none focus:ring-2 focus:ring-[#7C9E8A]/50 font-[var(--font-dm-sans)]"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className="w-10 h-10 rounded-full bg-[#7C9E8A] hover:bg-[#6B8E7A] disabled:bg-[#7C9E8A]/50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
