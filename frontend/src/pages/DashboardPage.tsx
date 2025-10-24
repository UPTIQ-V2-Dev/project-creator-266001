import { Paperclip, FileText, Send, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SkillCard } from '@/components/common/SkillCard';
import { WelcomeCard } from '@/components/common/WelcomeCard';
import { AgentCard } from '@/components/common/AgentCard';
import { useDashboardStats, useRecentAgents } from '@/hooks/useDashboard';

export const DashboardPage = () => {
    const { data: stats, isLoading: statsLoading, error: statsError } = useDashboardStats();
    const { data: recentAgentsData, isLoading: agentsLoading, error: agentsError } = useRecentAgents();

    const handleAgentClick = (agentId: string) => {
        console.log('Agent clicked:', agentId);
    };

    const handleCreateApp = () => {
        console.log('Create app clicked');
    };

    const handleCreateAgent = () => {
        console.log('Create agent clicked');
    };

    return (
        <div className='p-6 space-y-6 max-w-7xl mx-auto'>
            {/* Welcome Section */}
            <div className='space-y-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h1 className='text-2xl font-bold'>Hello, Sagar Test</h1>
                        <p className='text-muted-foreground'>What would you like to build today?</p>
                    </div>
                    <div className='flex gap-2'>
                        <Button
                            onClick={handleCreateApp}
                            className='flex items-center gap-2'
                        >
                            <Plus className='h-4 w-4' />
                            App
                        </Button>
                        <Button
                            onClick={handleCreateAgent}
                            variant='outline'
                            className='flex items-center gap-2'
                        >
                            <Plus className='h-4 w-4' />
                            Agent
                        </Button>
                    </div>
                </div>

                <div className='text-sm text-muted-foreground'>Describe how you want to create...</div>

                {/* Input Section */}
                <div className='flex gap-3'>
                    <div className='flex-1 relative'>
                        <Input
                            placeholder='Start typing your request...'
                            className='pr-24'
                        />
                        <div className='absolute right-2 top-1/2 -translate-y-1/2 flex gap-1'>
                            <Button
                                size='sm'
                                variant='ghost'
                                className='h-7 w-7 p-0'
                            >
                                <Paperclip className='h-4 w-4' />
                            </Button>
                            <Button
                                size='sm'
                                variant='ghost'
                                className='h-7 w-7 p-0'
                            >
                                <FileText className='h-4 w-4' />
                            </Button>
                        </div>
                    </div>
                    <Button
                        size='sm'
                        className='px-4'
                    >
                        <Send className='h-4 w-4' />
                    </Button>
                </div>

                <div className='text-xs text-muted-foreground'>
                    *Use this workspace to create powerful apps, agents, and workflows to accelerate.
                </div>
            </div>

            {/* Main Content Grid */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                {/* Left Column - Skills and Welcome */}
                <div className='space-y-6'>
                    {/* Skills Counter */}
                    {statsLoading ? (
                        <Card>
                            <CardContent className='p-6'>
                                <Skeleton className='h-12 w-20 mb-2' />
                                <Skeleton className='h-4 w-32' />
                            </CardContent>
                        </Card>
                    ) : statsError ? (
                        <Card>
                            <CardContent className='p-6'>
                                <div className='text-destructive'>Failed to load stats</div>
                            </CardContent>
                        </Card>
                    ) : (
                        <SkillCard count={stats?.skillsCount || 0} />
                    )}

                    {/* Welcome Card */}
                    <WelcomeCard />
                </div>

                {/* Right Column - Recently Worked On */}
                <div className='lg:col-span-2'>
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg font-semibold'>Recently Worked On</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            {agentsLoading ? (
                                <div className='space-y-3'>
                                    {[...Array(5)].map((_, i) => (
                                        <div
                                            key={i}
                                            className='flex items-center gap-3 p-3'
                                        >
                                            <Skeleton className='h-4 w-4' />
                                            <div className='flex-1'>
                                                <Skeleton className='h-4 w-48 mb-2' />
                                                <Skeleton className='h-3 w-32' />
                                            </div>
                                            <Skeleton className='h-3 w-20' />
                                        </div>
                                    ))}
                                </div>
                            ) : agentsError ? (
                                <div className='text-center py-8 text-muted-foreground'>
                                    Failed to load recent agents
                                </div>
                            ) : recentAgentsData?.agents?.length ? (
                                <div className='space-y-3'>
                                    {recentAgentsData.agents.map(agent => (
                                        <AgentCard
                                            key={agent.id}
                                            agent={agent}
                                            onClick={handleAgentClick}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className='text-center py-8 text-muted-foreground'>
                                    No recent agents found. Create your first agent to get started!
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
