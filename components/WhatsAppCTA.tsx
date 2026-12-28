"use client"

import React from "react"

interface Props {
  href: string
  pagePath: string
  serviceName: string
  className?: string
  children: React.ReactNode
}

export default function WhatsAppCTA({
  href,
  className,
  children,
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  )
}
