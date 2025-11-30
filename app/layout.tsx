import type { ReactNode } from "react";
import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { Metadata } from "next";

interface Props {
    readonly children: ReactNode;
}

export const metadata: Metadata = {
    title: "Mapping & Policy Tool",
    description: "Manage mappings and policies efficiently",
};

export default function RootLayout({ children }: Props) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <SidebarProvider>
                        <AppSidebar />
                        <SidebarInset>
                            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                                <SidebarTrigger className="-ml-1" />
                                <div className="ml-auto">
                                    <ThemeToggle />
                                </div>
                            </header>
                            <main className="flex flex-1 flex-col p-4">{children}</main>
                        </SidebarInset>
                    </SidebarProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
