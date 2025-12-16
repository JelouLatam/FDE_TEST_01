import React from 'react';

interface DashboardCardProps {
    title: string;
    value: number;
    color: 'indigo' | 'green' | 'blue';
}

const colorMap = {
    indigo: { bg: 'bg-indigo-600', text: 'text-indigo-50', icon: 'bg-indigo-700' },
    green: { bg: 'bg-green-500', text: 'text-white', icon: 'bg-green-600' },
    blue: { bg: 'bg-blue-500', text: 'text-white', icon: 'bg-blue-600' },
};

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, color }) => {
    const styles = colorMap[color];
   
    return (
        <div className={`p-6 rounded-xl shadow-lg ${styles.bg}`}>
            <h3 className={`text-sm font-medium ${styles.text} opacity-80 uppercase tracking-wider`}>
                {title}
            </h3>
            <p className="mt-1 text-3xl font-bold text-white">
                {value.toLocaleString()}
            </p>
        </div>
    );
};

export default DashboardCard;