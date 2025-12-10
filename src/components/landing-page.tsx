'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Video,
    Users,
    Shield,
    Zap,
    Globe,
    Lock,
    ArrowRight,
    Sparkles,
} from 'lucide-react';

interface LandingPageProps {
    onJoinMeeting: (roomName: string, displayName: string) => void;
}

export function LandingPage({ onJoinMeeting }: LandingPageProps) {
    const [roomName, setRoomName] = useState('');
    const [displayName, setDisplayName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (roomName.trim() && displayName.trim()) {
            onJoinMeeting(roomName.trim(), displayName.trim());
        }
    };

    const generateRandomRoom = () => {
        const adjectives = ['swift', 'bright', 'cosmic', 'stellar', 'quantum', 'nexus', 'prime', 'ultra'];
        const nouns = ['meeting', 'room', 'space', 'hub', 'zone', 'chamber', 'arena', 'vault'];
        const random = Math.floor(Math.random() * 1000);
        const roomName = `${adjectives[Math.floor(Math.random() * adjectives.length)]}-${nouns[Math.floor(Math.random() * nouns.length)]
            }-${random}`;
        setRoomName(roomName);
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-12">
                {/* Header */}
                <div className="text-center mb-16 fade-in">
                    <Badge variant="secondary" className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2">
                        <Sparkles className="w-4 h-4 mr-2 inline" />
                        Powered by Jitsi Meet
                    </Badge>
                    <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                        Connect Anywhere
                    </h1>
                    <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
                        Secure, high-quality video conferencing for teams of all sizes
                    </p>
                </div>

                {/* Main Card */}
                <div className="max-w-2xl mx-auto mb-16">
                    <Card className="glass-effect border-white/10 backdrop-blur-xl shadow-2xl fade-in">
                        <CardHeader className="text-center pb-4">
                            <CardTitle className="text-3xl text-white">Start a Meeting</CardTitle>
                            <CardDescription className="text-white/60 text-base">
                                Enter your details to join or create a room
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="displayName" className="text-sm font-medium text-white/90">
                                        Your Name
                                    </label>
                                    <Input
                                        id="displayName"
                                        type="text"
                                        placeholder="Enter your display name"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-purple-500/50 h-12 text-base"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="roomName" className="text-sm font-medium text-white/90">
                                            Room Name
                                        </label>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={generateRandomRoom}
                                            className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 h-auto py-1"
                                        >
                                            <Zap className="w-3 h-3 mr-1" />
                                            Generate
                                        </Button>
                                    </div>
                                    <Input
                                        id="roomName"
                                        type="text"
                                        placeholder="Enter or generate a room name"
                                        value={roomName}
                                        onChange={(e) => setRoomName(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-purple-500/50 h-12 text-base"
                                        required
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold shadow-lg shadow-purple-500/30 transition-all"
                                >
                                    Join Meeting
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    <Card className="glass-effect border-white/10 backdrop-blur-xl hover:border-purple-500/30 transition-all fade-in">
                        <CardContent className="pt-6">
                            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                                <Shield className="w-6 h-6 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">End-to-End Encrypted</h3>
                            <p className="text-white/60">
                                Your conversations are secure with industry-standard encryption
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="glass-effect border-white/10 backdrop-blur-xl hover:border-blue-500/30 transition-all fade-in delay-100">
                        <CardContent className="pt-6">
                            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                                <Video className="w-6 h-6 text-blue-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">HD Video Quality</h3>
                            <p className="text-white/60">
                                Crystal clear video and audio for the best meeting experience
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="glass-effect border-white/10 backdrop-blur-xl hover:border-pink-500/30 transition-all fade-in delay-200">
                        <CardContent className="pt-6">
                            <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4">
                                <Users className="w-6 h-6 text-pink-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Unlimited Participants</h3>
                            <p className="text-white/60">
                                Host meetings with as many participants as you need
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Additional Features */}
                <div className="mt-12 max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="fade-in delay-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Globe className="w-8 h-8 text-purple-400" />
                            </div>
                            <h4 className="text-white font-semibold mb-2">Global Reach</h4>
                            <p className="text-white/60 text-sm">Connect from anywhere in the world</p>
                        </div>

                        <div className="fade-in delay-400">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Lock className="w-8 h-8 text-blue-400" />
                            </div>
                            <h4 className="text-white font-semibold mb-2">Privacy First</h4>
                            <p className="text-white/60 text-sm">No data collection or tracking</p>
                        </div>

                        <div className="fade-in delay-500">
                            <div className="w-16 h-16 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-8 h-8 text-pink-400" />
                            </div>
                            <h4 className="text-white font-semibold mb-2">Lightning Fast</h4>
                            <p className="text-white/60 text-sm">Optimized for performance</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
