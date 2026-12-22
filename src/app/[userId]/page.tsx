import { Metadata } from 'next';
import UserVanityClient from '../UserVanityClient';
import { DEMO, demoUsers } from '@/demo/data';

// Next 16 passes params as a Promise.
interface UserVanityPageProps {
  params: Promise<{
    userId: string;
  }>;
}

// Only the archived demo is statically exported; the live app rendered on demand.
export async function generateStaticParams() {
  return DEMO ? demoUsers.map((userId) => ({ userId })) : [];
}

export async function generateMetadata({ params }: UserVanityPageProps): Promise<Metadata> {
  const { userId } = await params;
  
  return {
    title: `Photos for ${userId} | LuxSync Gallery`,
    description: `View galleries and photos for user ${userId} on LuxSync`,
    openGraph: {
      title: `Photos for ${userId}` ,
      description: `Galleries and photos tagged to user ${userId}`,
      type: 'profile',
      url: `https://luxsync.vercel.app/${userId}`,
      siteName: 'LuxSync',
    },
    twitter: {
      card: 'summary',
      title: `Photos for ${userId}`,
      description: `Galleries and photos tagged to user ${userId}`,
    },
  };
}

export default async function UserVanityPage({ params }: UserVanityPageProps) {
  const { userId } = await params;
  
  return <UserVanityClient userId={userId} />;
}