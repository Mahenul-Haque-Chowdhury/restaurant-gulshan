import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center px-6">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Page not found</h1>
        <p className="text-muted-foreground mb-8">The page you’re looking for doesn’t exist.</p>
        <Link href="/">
          <Button className="rounded-none">Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
