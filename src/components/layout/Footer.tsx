
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-card/50">
      <div className="container mx-auto py-12 px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-gradient-cyberpunk mb-2">FocusFlow</h3>
            <p className="text-muted-foreground">Your AI-powered partner for achieving deep focus and academic excellence.</p>
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><Link href="/features" className="text-muted-foreground hover:text-primary">Features</Link></li>
              <li><Link href="/blogs" className="text-muted-foreground hover:text-primary">Blogs</Link></li>
              <li><Link href="/leaderboard" className="text-muted-foreground hover:text-primary">Leaderboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-2">Contact Us</h4>
            <p className="text-muted-foreground">Have questions or feedback?</p>
            <a href="mailto:dkb8923@gmail.com" className="text-primary hover:underline">dkb8923@gmail.com</a>
          </div>
        </div>
        <Separator className="my-8 border-primary/20" />
        <p className="text-center text-muted-foreground">&copy; {new Date().getFullYear()} FocusFlow. All rights reserved.</p>
      </div>
    </footer>
  );
}
