import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-6">
            Mission Control for Your Strike Force
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Plan and deploy winning squads faster. Import your roster, get recommendations for War / Crucible / Raids, and iterate quickly—offline, no accounts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/roster"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm"
            >
              Deploy Roster
            </Link>
            <a
              href="#features"
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-md shadow-sm"
            >
              Learn More
            </a>
          </div>
        </div>

        <div id="features" className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Features</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-gray-800 p-6 rounded-lg shadow">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Team Builder</h3>
              <p className="text-gray-300">Create optimal teams with smart recommendations based on your roster.</p>
              <Link to="/teams" className="mt-4 inline-block text-blue-400 hover:text-blue-300">Try it out →</Link>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Roster Management</h3>
              <p className="text-gray-300">Import and manage your collection with our easy-to-use tools.</p>
              <Link to="/roster" className="mt-4 inline-block text-green-400 hover:text-green-300">Manage Roster →</Link>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Meta Analysis</h3>
              <p className="text-gray-300">Stay ahead with the latest meta reports and team compositions.</p>
              <Link to="/meta" className="mt-4 inline-block text-purple-400 hover:text-purple-300">View Meta →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
