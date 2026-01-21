function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            About This Project
          </h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Tech Stack
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <div>
                  <strong>React 18:</strong> A JavaScript library for building user interfaces
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <div>
                  <strong>Vite:</strong> Next generation frontend tooling for faster development
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <div>
                  <strong>Tailwind CSS:</strong> A utility-first CSS framework for rapid UI development
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <div>
                  <strong>React Router v6:</strong> Declarative routing for React applications
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Getting Started
            </h2>
            <div className="prose text-gray-700">
              <p className="mb-4">
                This project is set up with a modern development environment. 
                You can start building your application by modifying the components 
                in the <code className="bg-gray-100 px-2 py-1 rounded">src</code> directory.
              </p>
              <p>
                The application uses React Router for navigation, so you can easily 
                add new pages and routes as your project grows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
