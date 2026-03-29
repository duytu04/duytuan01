import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import { Drawer, DrawerContent } from '@heroui/react';
import { motion } from 'framer-motion';

const MainLayout: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen w-full bg-background text-foreground overflow-hidden selection:bg-primary/30 selection:text-white">
            {/* Desktop Sidebar */}
            <Sidebar className="hidden md:flex border-r border-white/5" />

            {/* Mobile Sidebar (Drawer) */}
            <Drawer 
                isOpen={isMobileMenuOpen} 
                onOpenChange={setIsMobileMenuOpen}
                placement="left"
                classNames={{
                    base: "bg-content1/95 backdrop-blur-2xl border-r border-white/10",
                    wrapper: "z-[100]"
                }}
                size="xs"
                motionProps={{
                    variants: {
                        enter: {
                            x: 0,
                            opacity: 1,
                            transition: { duration: 0.3, ease: "easeOut" }
                        },
                        exit: {
                            x: -100,
                            opacity: 0,
                            transition: { duration: 0.2, ease: "easeIn" }
                        }
                    }
                }}
            >
                <DrawerContent>
                    {(onClose) => (
                        <div className="h-full overflow-hidden w-full flex flex-col">
                            <Sidebar isMobile onClose={onClose} />
                        </div>
                    )}
                </DrawerContent>
            </Drawer>

            <div className="flex flex-col flex-1 min-w-0 relative">
                <Header onMenuClick={() => setIsMobileMenuOpen(true)} />
                <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-content2/30 via-background to-background relative custom-scrollbar">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="h-full w-full"
                    >
                        <Outlet />
                    </motion.div>
                </main>
                
                {/* Decorative Elements */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
            </div>
        </div>
    );
};

export default MainLayout;
