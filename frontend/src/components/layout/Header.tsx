import { Bell, HelpCircle, Settings, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export const Header = () => {
    return (
        <header className='h-16 bg-background border-b border-border px-6 flex items-center justify-between'>
            {/* Left side - Workspace selector */}
            <div className='flex items-center gap-3'>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant='outline'
                            className='flex items-center gap-2 h-9'
                        >
                            <div className='w-5 h-5 bg-primary rounded-sm flex items-center justify-center'>
                                <span className='text-primary-foreground text-xs font-bold'>S</span>
                            </div>
                            <span className='font-medium'>Sagar Test</span>
                            <ChevronDown className='h-4 w-4' />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align='start'
                        className='w-56'
                    >
                        <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <div className='flex items-center gap-2'>
                                <div className='w-4 h-4 bg-primary rounded-sm flex items-center justify-center'>
                                    <span className='text-primary-foreground text-xs font-bold'>S</span>
                                </div>
                                Sagar Test
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>+ Create New Workspace</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Right side - User menu, notifications, help */}
            <div className='flex items-center gap-2'>
                {/* Help */}
                <Button
                    variant='ghost'
                    size='sm'
                    className='gap-2'
                >
                    <HelpCircle className='h-4 w-4' />
                    Help and Documentation
                </Button>

                {/* Notifications */}
                <Button
                    variant='ghost'
                    size='sm'
                    className='relative'
                >
                    <Bell className='h-4 w-4' />
                    <Badge
                        variant='destructive'
                        className='absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs'
                    >
                        3
                    </Badge>
                </Button>

                {/* User menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant='ghost'
                            size='sm'
                            className='flex items-center gap-2'
                        >
                            <Avatar className='h-8 w-8'>
                                <AvatarImage
                                    src='/placeholder-avatar.jpg'
                                    alt='User'
                                />
                                <AvatarFallback className='bg-primary text-primary-foreground'>ST</AvatarFallback>
                            </Avatar>
                            <span className='font-medium'>Sagar Test</span>
                            <ChevronDown className='h-4 w-4' />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align='end'
                        className='w-56'
                    >
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <User className='mr-2 h-4 w-4' />
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className='mr-2 h-4 w-4' />
                            Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className='text-destructive'>Sign Out</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
};
