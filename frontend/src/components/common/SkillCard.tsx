import { Card, CardContent } from '@/components/ui/card';

interface SkillCardProps {
    count: number;
}

export const SkillCard = ({ count }: SkillCardProps) => {
    return (
        <Card className='bg-primary text-primary-foreground'>
            <CardContent className='p-6'>
                <div className='space-y-2'>
                    <h2 className='text-4xl font-bold'>{count.toLocaleString()}</h2>
                    <p className='text-primary-foreground/80'>Skills and Counting</p>
                </div>
            </CardContent>
        </Card>
    );
};
