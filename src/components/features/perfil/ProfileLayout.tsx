import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import ProfileSidebar from './ProfileSidebar';

const ProfileLayout: React.FC = () => {
    const { user } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const initials = user?.nome 
        ? user.nome.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() 
        : 'U';

    return (
        <div className="animate-in fade-in duration-700 pt-10 pb-20 max-w-[1200px] mx-auto px-5">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Desktop Sidebar */}
                    <aside className="hidden lg:block w-72 shrink-0 self-start sticky top-28">
                        <div className="bg-white rounded-[2.5rem] border border-cosy-brown-100/50 shadow-sm shadow-mellow-yellow-200/50 overflow-hidden">
                            <ProfileSidebar />
                        </div>
                    </aside>

                    {/* Mobile Header */}
                    <div className="lg:hidden flex items-center justify-between bg-white rounded-2xl px-5 py-4 border border-cosy-brown-100/50 shadow-sm shadow-mellow-yellow-100/50">
                        <div className="flex items-center gap-3">
                            {user?.pfp ? (
                                <img 
                                    src={user?.pfp as string} 
                                    alt="" 
                                    className="w-9 h-9 rounded-xl object-cover border border-mellow-yellow-300" 
                                />
                            ) : (
                                <div className="w-9 h-9 rounded-xl bg-mellow-yellow-400 flex items-center justify-center text-white font-black text-sm">
                                    {initials}
                                </div>
                            )}
                            <span className="font-black text-cosy-brown-700">
                                {user?.nome as string || 'Meu Perfil'}
                            </span>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 rounded-xl hover:bg-mellow-yellow-50 text-cosy-brown-600 transition-colors"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Mobile Sidebar Overlay */}
                    {isSidebarOpen && (
                        <div className="fixed inset-0 z-[2000] lg:hidden">
                            <div 
                                className="absolute inset-0 bg-cosy-brown-900/40 backdrop-blur-sm shadow-inner" 
                                onClick={() => setIsSidebarOpen(false)} 
                            />
                            <div className="absolute left-0 top-0 h-full w-[80%] max-w-xs bg-white shadow-2xl rounded-r-[3rem] flex flex-col overflow-hidden animate-in slide-in-from-left duration-300">
                                <div className="p-5 flex justify-end border-b border-mellow-yellow-100">
                                    <button 
                                        onClick={() => setIsSidebarOpen(false)} 
                                        className="p-2 rounded-full hover:bg-mellow-yellow-50 text-cosy-brown-500"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <ProfileSidebar onItemClick={() => setIsSidebarOpen(false)} />
                            </div>
                        </div>
                    )}

                    {/* Main Content Area */}
                    <div className="flex-1 min-w-0">
                        <Outlet />
                    </div>
            </div>
        </div>
    );
};

export default ProfileLayout;
