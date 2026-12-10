// components/shared/WhatsAppBubble.tsx
"use client";

const WHATSAPP_NUMBER = "923168946190";
const WHATSAPP_MESSAGE = "Hi Umair, I found your portfolio and want to talk about a project.";

export function WhatsAppBubble() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 grid size-12 sm:bottom-6 sm:right-6 sm:size-14 place-items-center rounded-full border-2 border-foreground shadow-brutal transition-all duration-150 hover:translate-x-0.75 hover:translate-y-0.75 hover:shadow-brutal-sm"
      style={{ background: "#25D366" }}
    >
      <span className="absolute inset-0 rounded-full animate-ping" style={{ background: "#25D366", opacity: 0.55, animationDuration: "2.4s" }} aria-hidden="true" />
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" className="relative" aria-hidden="true">
        <path d="M12.01 2C6.48 2 2 6.48 2 12c0 1.84.5 3.58 1.36 5.08L2 22l5.06-1.32A9.94 9.94 0 0 0 12.01 22C17.53 22 22 17.52 22 12S17.53 2 12.01 2Zm0 18.13c-1.62 0-3.13-.45-4.42-1.23l-.32-.19-3 .78.8-2.93-.2-.3a8.1 8.1 0 0 1-1.26-4.26c0-4.5 3.66-8.16 8.4-8.16 4.72 0 8.4 3.66 8.4 8.16 0 4.5-3.68 8.13-8.4 8.13Zm4.6-6.1c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.86-.87 2.09 0 1.23.9 2.42 1.02 2.59.13.17 1.77 2.76 4.29 3.76.6.26 1.07.42 1.44.53.6.19 1.15.17 1.59.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.11-.23-.17-.48-.3Z" />
      </svg>
    </a>
  );
}
