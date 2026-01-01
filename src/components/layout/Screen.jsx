import React from 'react';

const Screen = ({ title, icon: IconComponent, children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-black pb-20">
            {title && (
                <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-sm border-b border-gray-800 px-4 py-4">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-3 font-title">
                        {IconComponent && <IconComponent className="w-7 h-7 text-primary-400" />}
                        {title}
                    </h1>
                </div>
            )}
            <div className="px-4 py-6">{children}</div>
        </div>
    );
};

export default Screen;
