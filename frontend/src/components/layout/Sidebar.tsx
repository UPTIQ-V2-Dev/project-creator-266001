import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Blocks,
    Bot,
    BookOpen,
    Database,
    ShieldCheck,
    BarChart3,
    Settings,
    Brain,
    Users,
    GitBranch,
    Github
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';

interface NavigationItem {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    isActive?: boolean;
}

interface NavigationSection {
    title?: string;
    items: NavigationItem[];
}

export const Sidebar = () => {
    const location = useLocation();

    const navigationSections: NavigationSection[] = [
        {
            items: [
                {
                    name: 'Dashboard',
                    href: '/',
                    icon: LayoutDashboard,
                    isActive: location.pathname === '/'
                },
                {
                    name: 'App Builder',
                    href: '/app-builder',
                    icon: Blocks,
                    isActive: location.pathname === '/app-builder'
                },
                {
                    name: 'Agent Builder',
                    href: '/agent-builder',
                    icon: Bot,
                    isActive: location.pathname === '/agent-builder'
                },
                {
                    name: 'Sales Library',
                    href: '/sales-library',
                    icon: BookOpen,
                    isActive: location.pathname === '/sales-library'
                },
                {
                    name: 'RAG',
                    href: '/rag',
                    icon: Database,
                    isActive: location.pathname === '/rag'
                }
            ]
        },
        {
            title: 'Model Hub',
            items: [
                {
                    name: 'Security & Monitoring',
                    href: '/security-monitoring',
                    icon: ShieldCheck,
                    isActive: location.pathname === '/security-monitoring'
                },
                {
                    name: 'Config and Utils',
                    href: '/config-utils',
                    icon: Settings,
                    isActive: location.pathname === '/config-utils'
                },
                {
                    name: 'Insights',
                    href: '/insights',
                    icon: BarChart3,
                    isActive: location.pathname === '/insights'
                }
            ]
        },
        {
            title: 'Join the Community',
            items: [
                {
                    name: 'Share ideas, ask questions, and learn from other builders here',
                    href: '/community',
                    icon: Users,
                    isActive: false
                }
            ]
        }
    ];

    return (
        <aside className='w-64 bg-background border-r border-border flex flex-col h-screen'>
            {/* Header */}
            <div className='p-4 border-b border-border'>
                <div className='flex items-center gap-2'>
                    <Brain className='h-6 w-6 text-primary' />
                    <span className='font-semibold text-lg'>AI Workbench</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className='flex-1 overflow-y-auto p-4 space-y-6'>
                {navigationSections.map((section, sectionIndex) => (
                    <div
                        key={sectionIndex}
                        className='space-y-2'
                    >
                        {section.title && (
                            <>
                                <Collapsible defaultOpen={sectionIndex < 2}>
                                    <CollapsibleTrigger asChild>
                                        <Button
                                            variant='ghost'
                                            className='w-full justify-between h-8 p-0 font-medium text-sm text-muted-foreground'
                                        >
                                            {section.title}
                                            <GitBranch className='h-4 w-4' />
                                        </Button>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className='space-y-1 pt-2'>
                                        {section.items.map(item => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.href}
                                                    to={item.href}
                                                >
                                                    <Button
                                                        variant={item.isActive ? 'default' : 'ghost'}
                                                        size='sm'
                                                        className={cn(
                                                            'w-full justify-start gap-2 h-9 font-normal',
                                                            item.isActive && 'bg-primary text-primary-foreground',
                                                            section.title === 'Join the Community' &&
                                                                'text-xs text-muted-foreground p-2 h-auto whitespace-normal text-left'
                                                        )}
                                                    >
                                                        <Icon className='h-4 w-4 shrink-0' />
                                                        {item.name}
                                                    </Button>
                                                </Link>
                                            );
                                        })}
                                    </CollapsibleContent>
                                </Collapsible>
                                {sectionIndex < navigationSections.length - 1 && <Separator className='my-4' />}
                            </>
                        )}
                        {!section.title && (
                            <div className='space-y-1'>
                                {section.items.map(item => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            to={item.href}
                                        >
                                            <Button
                                                variant={item.isActive ? 'default' : 'ghost'}
                                                size='sm'
                                                className={cn(
                                                    'w-full justify-start gap-2 h-9 font-normal',
                                                    item.isActive && 'bg-primary text-primary-foreground'
                                                )}
                                            >
                                                <Icon className='h-4 w-4' />
                                                {item.name}
                                            </Button>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            {/* Footer */}
            <div className='p-4 border-t border-border'>
                <Button
                    variant='ghost'
                    size='sm'
                    className='w-full justify-start gap-2'
                >
                    <Github className='h-4 w-4' />
                    GitHub
                </Button>
            </div>
        </aside>
    );
};
