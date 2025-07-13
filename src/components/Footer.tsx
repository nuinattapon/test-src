import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t p-4 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} My App. All rights reserved.
    </footer>
  )
}
