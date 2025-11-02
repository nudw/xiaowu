import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <section>
      <h1 className={cn('text-2xl', 'font-bold')}>Welcome to Next.js 15</h1>
      <p>
        This project is initialized with the App Router, TypeScript (strict), ESLint, and
        Prettier. It also supports absolute imports using the <code>@/*</code> alias.
      </p>
      <div style={{ marginTop: 16 }}>
        <Button onClick={() => console.log('Clicked!')}>Primary Button</Button>
      </div>
    </section>
  );
}
