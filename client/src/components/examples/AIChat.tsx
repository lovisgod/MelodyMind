import { useState } from "react";
import { AIChat } from "../AIChat";

export default function AIChatExample() {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => {
    setIsOpen(false);
    console.log('AI Chat closed');
  };

  const handleCreatePlaylist = (query: string) => {
    console.log('Creating playlist for query:', query);
  };

  return (
    <AIChat
      isOpen={isOpen}
      onClose={handleClose}
      onCreatePlaylist={handleCreatePlaylist}
    />
  );
}