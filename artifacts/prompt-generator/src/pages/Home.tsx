import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChatPromptBuilder } from "@/components/ChatPromptBuilder";
import { ImagePromptBuilder } from "@/components/ImagePromptBuilder";
import { CodingPromptBuilder } from "@/components/CodingPromptBuilder";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between p-4 px-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground">
              <Terminal className="w-5 h-5" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">Prompt IDE</h1>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <Tabs defaultValue="chat" className="flex-1 flex flex-col">
          <div className="border-b border-border bg-card/50 px-8 py-2">
            <div className="max-w-[1600px] mx-auto">
              <TabsList className="bg-transparent space-x-2">
                <TabsTrigger 
                  value="chat" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-6"
                >
                  Chat
                </TabsTrigger>
                <TabsTrigger 
                  value="images" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-6"
                >
                  Images
                </TabsTrigger>
                <TabsTrigger 
                  value="coding" 
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-6"
                >
                  Coding
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
          
          <div className="flex-1 bg-muted/20">
            <TabsContent value="chat" className="m-0 border-none outline-none h-full">
              <ChatPromptBuilder />
            </TabsContent>
            <TabsContent value="images" className="m-0 border-none outline-none h-full">
              <ImagePromptBuilder />
            </TabsContent>
            <TabsContent value="coding" className="m-0 border-none outline-none h-full">
              <CodingPromptBuilder />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}