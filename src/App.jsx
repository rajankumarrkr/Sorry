import React from 'react';

function App() {
  const messages = Array.from({ length: 100000 });

  return (
    <div className="min-h-screen bg-pink-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-pink-100">
        <div className="bg-pink-500 text-white p-6 text-center sticky top-0 z-10 shadow-md">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">100,000 Reasons Why</h1>
          <p className="mt-2 text-pink-100 font-medium">A lot of love, just for you ❤️</p>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {messages.map((_, index) => (
              <div
                key={index}
                className="bg-pink-100 text-pink-700 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-pink-200 hover:scale-105 transition-transform duration-200 cursor-default shadow-sm border border-pink-200"
              >
                {index + 1}. I love you pooja
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
