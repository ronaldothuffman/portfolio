import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://ronaldtang.vercel.app'),
  title: 'Ronald Tang - Machine Learning Engineer',
  description: 'Machine Learning Engineer passionate about AI, data science, and building intelligent systems.',
  keywords: ['Machine Learning', 'AI', 'Data Science', 'Python', 'Deep Learning', 'ML Engineer'],
  authors: [{ name: 'Ronald Tang' }],
  openGraph: {
    title: 'Ronald Tang - Machine Learning Engineer',
    description: 'Machine Learning Engineer passionate about AI, data science, and building intelligent systems.',
    type: 'website',
    url: 'https://ronaldtang.vercel.app',
    siteName: 'Ronald Tang Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ronald Tang - Machine Learning Engineer',
    description: 'Machine Learning Engineer passionate about AI, data science, and building intelligent systems.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Disable drag and copy functionality
              document.addEventListener('DOMContentLoaded', function() {
                // Prevent context menu
                document.addEventListener('contextmenu', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent drag start
                document.addEventListener('dragstart', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent drag
                document.addEventListener('drag', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent drag over
                document.addEventListener('dragover', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent drop
                document.addEventListener('drop', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent text selection
                document.addEventListener('selectstart', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent copy
                document.addEventListener('copy', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent cut
                document.addEventListener('cut', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent paste
                document.addEventListener('paste', function(e) {
                  e.preventDefault();
                  return false;
                });
                
                // Prevent keyboard shortcuts for copy/paste
                document.addEventListener('keydown', function(e) {
                  // Disable Ctrl+C, Ctrl+A, Ctrl+V, Ctrl+X, Ctrl+S, F12, Ctrl+Shift+I, Ctrl+U
                  if ((e.ctrlKey && (e.keyCode === 67 || e.keyCode === 65 || e.keyCode === 86 || e.keyCode === 88 || e.keyCode === 83 || e.keyCode === 85)) ||
                      e.keyCode === 123 || // F12
                      (e.ctrlKey && e.shiftKey && e.keyCode === 73)) { // Ctrl+Shift+I
                    e.preventDefault();
                    return false;
                  }
                });
                
                // Disable right-click on images
                document.addEventListener('mousedown', function(e) {
                  if (e.button === 2) { // Right click
                    e.preventDefault();
                    return false;
                  }
                });
              });
            `,
          }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
