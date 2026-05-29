import { FaUserCircle } from 'react-icons/fa'

export default function Dashboard() {

  const fullname = localStorage.getItem('fullname')

  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-blue-700 to-cyan-600 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-center text-white">

          <div className="flex justify-center mb-5">

            <FaUserCircle size={90} />

          </div>

          <h1 className="text-5xl font-extrabold mb-3">
            Welcome
          </h1>

          <p className="text-xl opacity-90">
            Authentication Dashboard
          </p>

        </div>

        {/* BODY */}
        <div className="p-10 text-center">

          <h2 className="text-4xl font-bold text-gray-800 mb-4">

            {fullname}

          </h2>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">

            Thank you for logging into the system successfully.
            Your account is active and ready to use.

          </p>

          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition duration-300 hover:scale-105 shadow-lg"
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  )
}