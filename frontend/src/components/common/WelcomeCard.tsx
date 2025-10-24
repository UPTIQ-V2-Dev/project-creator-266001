import { Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const WelcomeCard = () => {
    const handlePlayTutorial = () => {
        console.log('Playing tutorial video');
    };

    return (
        <Card>
            <CardHeader className='pb-3'>
                <CardTitle className='text-lg font-semibold'>Welcome to Uptiq AI Workbench!</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
                <p className='text-muted-foreground'>
                    Take a quick tour of Uptiq AI Workbench to explore how AI can enhance your workflow.
                </p>
                <div className='flex items-center justify-between'>
                    <Button
                        onClick={handlePlayTutorial}
                        className='flex items-center gap-2'
                    >
                        <Play className='h-4 w-4' />
                        Play Tutorial
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
