import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-8">
        <div className="container mx-auto text-center">
            <p className="text-sm">
            &copy; {new Date().getFullYear()} Work Manager. All rights reserved.
            </p>
            <p className="text-xs mt-2">
            Built with Next.js and Tailwind CSS
            </p>
        </div>
    </footer>
  )
}
