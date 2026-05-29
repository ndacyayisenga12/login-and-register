import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import API from '../services/api'

export default function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({

    fullname: '',
    location: '',
    password: ''
  })

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await API.post(
        '/register',
        formData
      )

      alert(res.data.message)

      navigate('/')

    } catch (error) {

      console.log(error)

      alert('Registration failed')
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center p-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-center text-purple-600 mb-8">
          Register
        </h1>

        <input
          type="text"
          name="fullname"
          placeholder="Enter fullname"
          onChange={handleChange}
          className="w-full border p-4 rounded-xl mb-4"
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Enter location"
          onChange={handleChange}
          className="w-full border p-4 rounded-xl mb-4"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          className="w-full border p-4 rounded-xl mb-6"
          required
        />

        <button
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl"
        >
          Register
        </button>

        <p className="text-center mt-5">

          Already have account?

          <Link
            to="/"
            className="text-purple-600 font-bold ml-2"
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  )
}