export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-4xl font-bold mb-4">Hello, Next.js + Tailwind 3!</h1>
      <p className="text-lg text-gray-700 mb-6 text-center">
        This is a simple project with your existing setup.
      </p>
      <button className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
        Click Me
      </button>
    </div>
  );
}
