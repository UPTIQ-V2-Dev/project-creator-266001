import { formatDistanceToNow } from 'date-fns';
import { Bot, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import type { Agent } from '@/types/agent';

interface AgentCardProps {
    agent: Agent;
    onClick?: (agentId: string) => void;
}

export const AgentCard = ({ agent, onClick }: AgentCardProps) => {
    const handleClick = () => {
        onClick?.(agent.id);
    };

    const formatLastUpdated = (dateString: string) => {
        try {
            return `Last updated on ${formatDistanceToNow(new Date(dateString), { addSuffix: true })}`;
        } catch {
            return 'Last updated recently';
        }
    };

    const getTypeIcon = () => {
        return <Bot className='h-4 w-4' />;
    };

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'active':
                return 'bg-green-500';
            case 'draft':
                return 'bg-yellow-500';
            case 'inactive':
                return 'bg-gray-500';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <Card
            className='cursor-pointer hover:shadow-md transition-shadow'
            onClick={handleClick}
        >
            <CardContent className='p-4'>
                <div className='flex items-start justify-between'>
                    <div className='flex items-start gap-3 flex-1 min-w-0'>
                        <div className='flex-shrink-0 mt-1'>{getTypeIcon()}</div>
                        <div className='flex-1 min-w-0'>
                            <div className='flex items-center gap-2 mb-1'>
                                <h3 className='font-medium text-sm truncate'>{agent.name}</h3>
                                {agent.status && (
                                    <Badge
                                        variant='secondary'
                                        className={`text-xs ${getStatusColor(agent.status)}`}
                                    >
                                        {agent.status}
                                    </Badge>
                                )}
                            </div>
                            <p className='text-xs text-muted-foreground'>{agent.type === 'agent' ? 'Agent' : 'App'}</p>
                            <p className='text-xs text-muted-foreground mt-2'>{formatLastUpdated(agent.lastUpdated)}</p>
                        </div>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            asChild
                            onClick={e => e.stopPropagation()}
                        >
                            <Button
                                variant='ghost'
                                size='sm'
                                className='h-8 w-8 p-0'
                            >
                                <MoreHorizontal className='h-4 w-4' />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem className='text-destructive'>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardContent>
        </Card>
    );
};
