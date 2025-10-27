import type {Metadata} from 'next';

import styles from './styles/style.module.css';

export const metadata: Metadata = {
  title: 'Ogni CRM',
  description: '',
  openGraph: {
    title: 'Ogni CRM',
    description: '',
    url: 'exampledomen.com',
    siteName: 'Ogni CRM',
    images: [
      {
        url: '/',
        width: 1260,
        height: 800,
      },
    ],
  },
};

export default function Main() {
  return <main className={styles.main}>Test</main>;
}
