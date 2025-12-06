import '../styles/globals.css';

export const metadata = {
    title: 'Otherside',
    description: 'Coming soon'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased bg-texture">
                {children}
            </body>
        </html>
    );
}
