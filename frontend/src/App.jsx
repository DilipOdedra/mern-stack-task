import MultiStepForm from "./components/MultiStepForm";
import UserSearch from "./components/UserSearch";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-slate-100">
      
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-xl font-bold text-indigo-600">
            MERN Technical Assessment
          </h1>
          <p className="text-sm text-slate-500">
            Internship – Practical MERN Tasks
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Intro Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-slate-800">
            Welcome 👋
          </h2>
          <p className="mt-2 text-slate-600">
            This project demonstrates frontend, backend, and database
            fundamentals using the MERN stack.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-medium">
              React
            </span>
            <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-medium">
              Node.js
            </span>
            <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-medium">
              MongoDB
            </span>
          </div>
        </div>

        {/* Task 1: User Search */}
        <UserSearch />
        <MultiStepForm/>

      </main>

    </div>
  );
}

export default App;
