'use client'

import React from 'react'

const WHATSAPP_NUMBER = '919311942727'
const DEFAULT_MESSAGE = encodeURIComponent(
  'Hi watNidea team, I would like to discuss a project.'
)

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with watNidea on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_12px_28px_rgba(37,211,102,0.5)] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      {/* Official WhatsApp Logo SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.352.616 4.648 1.787 6.672L2.667 29.333l6.837-1.792A13.28 13.28 0 0 0 16.004 29.333c7.367 0 13.333-5.969 13.333-13.333S23.371 2.667 16.004 2.667zm0 24.427a11.05 11.05 0 0 1-5.637-1.547l-.405-.24-4.059 1.064 1.083-3.957-.264-.421A11.033 11.033 0 0 1 4.907 16c0-6.117 4.979-11.093 11.097-11.093 2.965 0 5.752 1.155 7.848 3.251a11.028 11.028 0 0 1 3.245 7.842c0 6.117-4.976 11.094-11.093 11.094zm6.085-8.309c-.333-.168-1.973-.973-2.277-1.085-.307-.112-.528-.168-.752.168-.221.333-.861 1.085-1.056 1.307-.195.224-.389.251-.723.085-.333-.168-1.408-.52-2.683-1.656-.992-.885-1.661-1.979-1.856-2.312-.195-.333-.021-.515.147-.68.149-.149.333-.389.501-.584.165-.195.221-.333.333-.557.112-.221.056-.416-.027-.584-.085-.168-.752-1.808-1.029-2.475-.272-.651-.547-.563-.752-.573-.195-.011-.416-.011-.64-.011s-.584.083-.891.416c-.307.333-1.168 1.141-1.168 2.781s1.195 3.227 1.363 3.448c.165.224 2.352 3.592 5.699 5.037.797.344 1.419.549 1.904.704.8.253 1.528.219 2.104.133.643-.096 1.973-.805 2.251-1.584.277-.779.277-1.445.195-1.584-.083-.139-.307-.221-.64-.389z" />
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  )
}