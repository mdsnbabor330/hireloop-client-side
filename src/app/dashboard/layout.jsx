import DashboardSidebar from '@/components/Dashboard/DashboardSidebar';
import React from 'react';

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex min-h-screen gap-4 bg-[#121212] p-4 text-white mt-20">
            <DashboardSidebar/>
            <main className='flex-1'>{children}</main>
        </div>
    );
};

export default DashboardLayout;