export default function Footer() {
  return (
    <footer className="py-4 px-6 border-t">
      <div className="container mx-auto text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} My Awesome Blog. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}