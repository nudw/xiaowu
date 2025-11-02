import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function DemoPage() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-4xl font-bold mb-6">Component Showcase</h1>
        <p className="text-muted-foreground text-lg">
          This page demonstrates all the available components and styling features.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Cards</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is the card content area where you can place any content.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Action</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Another Card</CardTitle>
              <CardDescription>With different content</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cards are great for organizing related information together.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>No Footer</CardTitle>
              <CardDescription>Cards can work without footers too</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Simple and clean.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Typography</h2>
        <div className="space-y-4">
          <div>
            <h1 className="font-display text-5xl font-bold">Heading 1</h1>
            <h2 className="font-display text-4xl font-bold">Heading 2</h2>
            <h3 className="font-display text-3xl font-semibold">Heading 3</h3>
            <h4 className="text-2xl font-semibold">Heading 4</h4>
            <h5 className="text-xl font-medium">Heading 5</h5>
            <h6 className="text-lg font-medium">Heading 6</h6>
          </div>
          <div className="space-y-2">
            <p className="text-base">
              This is a regular paragraph with <strong>bold text</strong> and <em>italic text</em>.
            </p>
            <p className="text-muted-foreground">
              This is muted text, useful for secondary information.
            </p>
            <p className="text-sm">Small text for fine print or captions.</p>
            <p className="text-xs text-muted-foreground">Extra small text.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Colors</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <div className="h-20 rounded-md bg-background border flex items-center justify-center">
              background
            </div>
            <div className="h-20 rounded-md bg-foreground text-background flex items-center justify-center">
              foreground
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-20 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
              primary
            </div>
            <div className="h-20 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center">
              secondary
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-20 rounded-md bg-accent text-accent-foreground flex items-center justify-center">
              accent
            </div>
            <div className="h-20 rounded-md bg-muted text-muted-foreground flex items-center justify-center">
              muted
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Animations</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>Fade In</CardTitle>
            </CardHeader>
            <CardContent>
              <p>This card fades in on load.</p>
            </CardContent>
          </Card>
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle>Slide Up</CardTitle>
            </CardHeader>
            <CardContent>
              <p>This card slides up on load.</p>
            </CardContent>
          </Card>
          <Card className="animate-pulse-slow">
            <CardHeader>
              <CardTitle>Pulse Slow</CardTitle>
            </CardHeader>
            <CardContent>
              <p>This card pulses slowly.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-semibold">Responsive Grid</h2>
        <p className="text-muted-foreground">
          The grid adapts: 1 column on mobile, 2 on tablet, 3 on desktop.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>Item {i + 1}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Responsive grid item</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
