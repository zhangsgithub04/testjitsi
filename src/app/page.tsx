'use client';

import { useState } from 'react';
import { LandingPage } from '@/components/landing-page';
import { JitsiMeeting } from '@/components/jitsi-meeting';

export default function Home() {
  const [inMeeting, setInMeeting] = useState(false);
  const [meetingConfig, setMeetingConfig] = useState<{
    roomName: string;
    displayName: string;
  } | null>(null);

  const handleJoinMeeting = (roomName: string, displayName: string) => {
    setMeetingConfig({ roomName, displayName });
    setInMeeting(true);
  };

  const handleLeaveMeeting = () => {
    setInMeeting(false);
    setMeetingConfig(null);
  };

  if (inMeeting && meetingConfig) {
    return (
      <JitsiMeeting
        roomName={meetingConfig.roomName}
        displayName={meetingConfig.displayName}
        onLeave={handleLeaveMeeting}
      />
    );
  }

  return <LandingPage onJoinMeeting={handleJoinMeeting} />;
}

