import { Github, MessageCircle, Send } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-primary/20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">Zama Bounty</h3>
            <p className="text-muted-foreground">
              Building the future of confidential computing with Fully Homomorphic Encryption
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://guild.xyz/zama/developer-program" className="text-muted-foreground hover:text-primary transition-colors">
                  Developer Program
                </a>
              </li>
              <li>
                <a href="https://www.zama.ai/community" className="text-muted-foreground hover:text-primary transition-colors">
                  Community Forum
                </a>
              </li>
              <li>
                <a href="https://www.zama.ai/post/zama-bounty-program-season-10-create-a-hello-fhevm-tutorial" className="text-muted-foreground hover:text-primary transition-colors">
                  Full Requirements
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a 
                href="https://discord.com/invite/zama" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="https://twitter.com/zama_fhe" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://t.me/zama_on_telegram" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Send className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-primary/20 text-center text-muted-foreground">
          <p>© 2025 Zama. All rights reserved. • Season 10 Bounty Program</p>
        </div>
      </div>
    </footer>
  );
};
