import './globals.css';

export const metadata = {
  title: 'CEMNT × SCORCH | Where Coffee Meets Competition',
  description:
    'CEMNT × SCORCH is a premium lifestyle ecosystem combining an industrial café experience with a world-class pickleball arena. Meet. Play. Refuel. Repeat.',
  keywords: [
    'CEMNT',
    'SCORCH',
    'pickleball',
    'café',
    'lifestyle',
    'community',
    'premium',
    'industrial café',
    'pickleball arena',
  ],
  openGraph: {
    title: 'CEMNT × SCORCH | Where Coffee Meets Competition',
    description:
      'One space. Two experiences. A premium lifestyle ecosystem for the people of the concrete jungle.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
