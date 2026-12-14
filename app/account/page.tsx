import type { Metadata } from 'next';
import { SignIn } from '@/components/AccountForms';
export const metadata: Metadata = { title: 'Sign in', robots: { index: false } };
export default function Page() { return <main id="main" className="aph-wrap aph-content aph-content--wc aph-content--account"><SignIn /></main>; }
