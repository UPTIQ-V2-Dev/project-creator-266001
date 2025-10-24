import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const AppLayout = () => {
    return (
        <div className='h-screen bg-background overflow-hidden'>
            <div className='flex h-full'>
                <Sidebar />
                <div className='flex-1 flex flex-col overflow-hidden'>
                    <Header />
                    <main className='flex-1 overflow-y-auto'>
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
};
