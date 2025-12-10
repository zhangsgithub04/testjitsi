'use client';

import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Video,
    VideoOff,
    Mic,
    MicOff,
    Monitor,
    MonitorOff,
    Phone,
    Users,
    Settings,
    MessageSquare,
    MoreVertical,
    Maximize2,
    Minimize2,
} from 'lucide-react';

interface JitsiMeetingProps {
    roomName: string;
    displayName: string;
    onLeave?: () => void;
}

declare global {
    interface Window {
        JitsiMeetExternalAPI: any;
    }
}

export function JitsiMeeting({ roomName, displayName, onLeave }: JitsiMeetingProps) {
    const jitsiContainerRef = useRef<HTMLDivElement>(null);
    const [api, setApi] = useState<any>(null);
    const [isVideoMuted, setIsVideoMuted] = useState(false);
    const [isAudioMuted, setIsAudioMuted] = useState(false);
    const [isScreenSharing, setIsScreenSharing] = useState(false);
    const [participantCount, setParticipantCount] = useState(1);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load Jitsi Meet API script
        const script = document.createElement('script');
        script.src = 'https://meet.jit.si/external_api.js';
        script.async = true;
        script.onload = () => initializeJitsi();
        document.body.appendChild(script);

        return () => {
            if (api) {
                api.dispose();
            }
            document.body.removeChild(script);
        };
    }, []);

    const initializeJitsi = () => {
        if (!jitsiContainerRef.current || !window.JitsiMeetExternalAPI) return;

        const domain = 'meet.jit.si';
        const options = {
            roomName: roomName,
            width: '100%',
            height: '100%',
            parentNode: jitsiContainerRef.current,
            configOverwrite: {
                startWithAudioMuted: false,
                startWithVideoMuted: false,
                enableWelcomePage: false,
                prejoinPageEnabled: false,
                disableDeepLinking: true,
                toolbarButtons: [], // We'll use custom controls
            },
            interfaceConfigOverwrite: {
                SHOW_JITSI_WATERMARK: false,
                SHOW_WATERMARK_FOR_GUESTS: false,
                TOOLBAR_BUTTONS: [],
                SETTINGS_SECTIONS: ['devices', 'language'],
                FILM_STRIP_MAX_HEIGHT: 120,
            },
            userInfo: {
                displayName: displayName,
            },
        };

        const jitsiApi = new window.JitsiMeetExternalAPI(domain, options);
        setApi(jitsiApi);

        // Event listeners
        jitsiApi.addListener('videoConferenceJoined', () => {
            setIsLoading(false);
            console.log('Conference joined');
        });

        jitsiApi.addListener('participantJoined', () => {
            setParticipantCount((prev) => prev + 1);
        });

        jitsiApi.addListener('participantLeft', () => {
            setParticipantCount((prev) => Math.max(1, prev - 1));
        });

        jitsiApi.addListener('audioMuteStatusChanged', ({ muted }: { muted: boolean }) => {
            setIsAudioMuted(muted);
        });

        jitsiApi.addListener('videoMuteStatusChanged', ({ muted }: { muted: boolean }) => {
            setIsVideoMuted(muted);
        });

        jitsiApi.addListener('screenSharingStatusChanged', ({ on }: { on: boolean }) => {
            setIsScreenSharing(on);
        });
    };

    const toggleAudio = () => {
        if (api) {
            api.executeCommand('toggleAudio');
        }
    };

    const toggleVideo = () => {
        if (api) {
            api.executeCommand('toggleVideo');
        }
    };

    const toggleScreenShare = () => {
        if (api) {
            api.executeCommand('toggleShareScreen');
        }
    };

    const toggleChat = () => {
        if (api) {
            api.executeCommand('toggleChat');
        }
    };

    const toggleParticipants = () => {
        if (api) {
            api.executeCommand('toggleParticipantsPane');
        }
    };

    const openSettings = () => {
        if (api) {
            api.executeCommand('openSettingsDialog');
        }
    };

    const handleLeave = () => {
        if (api) {
            api.executeCommand('hangup');
            api.dispose();
        }
        if (onLeave) {
            onLeave();
        }
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            jitsiContainerRef.current?.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    return (
        <div className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Loading State */}
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
                    <Card className="p-8 glass-effect border-white/10">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
                            <p className="text-lg font-medium text-white">Joining meeting...</p>
                        </div>
                    </Card>
                </div>
            )}

            {/* Meeting Header */}
            <div className="absolute top-0 left-0 right-0 z-40 p-4 bg-gradient-to-b from-black/60 to-transparent">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30 px-3 py-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                            Live
                        </Badge>
                        <div className="flex items-center gap-2 text-white/90">
                            <Users className="w-4 h-4" />
                            <span className="text-sm font-medium">{participantCount} participant{participantCount !== 1 ? 's' : ''}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleFullscreen}
                            className="text-white hover:bg-white/10"
                        >
                            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Jitsi Container */}
            <div ref={jitsiContainerRef} className="w-full h-full" />

            {/* Control Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-40 p-6 bg-gradient-to-t from-black/80 via-black/60 to-transparent">
                <div className="max-w-4xl mx-auto">
                    <Card className="glass-effect border-white/10 p-4">
                        <div className="flex items-center justify-between">
                            {/* Left Controls */}
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={toggleChat}
                                    className="text-white hover:bg-white/10 transition-all"
                                >
                                    <MessageSquare className="w-5 h-5" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={toggleParticipants}
                                    className="text-white hover:bg-white/10 transition-all"
                                >
                                    <Users className="w-5 h-5" />
                                </Button>
                            </div>

                            {/* Center Controls */}
                            <div className="flex items-center gap-3">
                                <Button
                                    variant={isAudioMuted ? 'destructive' : 'secondary'}
                                    size="icon"
                                    onClick={toggleAudio}
                                    className={`w-12 h-12 rounded-full transition-all ${isAudioMuted
                                            ? 'bg-red-500 hover:bg-red-600'
                                            : 'bg-white/20 hover:bg-white/30 text-white'
                                        }`}
                                >
                                    {isAudioMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                                </Button>

                                <Button
                                    variant={isVideoMuted ? 'destructive' : 'secondary'}
                                    size="icon"
                                    onClick={toggleVideo}
                                    className={`w-12 h-12 rounded-full transition-all ${isVideoMuted
                                            ? 'bg-red-500 hover:bg-red-600'
                                            : 'bg-white/20 hover:bg-white/30 text-white'
                                        }`}
                                >
                                    {isVideoMuted ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                                </Button>

                                <Button
                                    variant={isScreenSharing ? 'default' : 'secondary'}
                                    size="icon"
                                    onClick={toggleScreenShare}
                                    className={`w-12 h-12 rounded-full transition-all ${isScreenSharing
                                            ? 'bg-purple-500 hover:bg-purple-600'
                                            : 'bg-white/20 hover:bg-white/30 text-white'
                                        }`}
                                >
                                    {isScreenSharing ? <MonitorOff className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                                </Button>

                                <Button
                                    variant="destructive"
                                    size="icon"
                                    onClick={handleLeave}
                                    className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 transition-all"
                                >
                                    <Phone className="w-5 h-5 rotate-135" />
                                </Button>
                            </div>

                            {/* Right Controls */}
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={openSettings}
                                    className="text-white hover:bg-white/10 transition-all"
                                >
                                    <Settings className="w-5 h-5" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-white hover:bg-white/10 transition-all"
                                >
                                    <MoreVertical className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
