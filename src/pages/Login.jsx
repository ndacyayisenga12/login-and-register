import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import API from '../services/api'

export default function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({

    fullname: '',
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
        '/login',
        formData
      )

      localStorage.setItem(
        'token',
        res.data.token
      )

      localStorage.setItem(
        'fullname',
        res.data.user.fullname
      )

      alert('Login successful')

      navigate('/dashboard')

    } catch (error) {

      console.log(error)

      alert('Invalid credentials')
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-r from-green-500 to-indigo-600 flex items-center justify-center p-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md"
      >

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Login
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
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          className="w-full border p-4 rounded-xl mb-6"
          required
        />

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl"
        >
          Login
        </button>

        <p className="text-center mt-5">

          Don't have account?

          <Link
            to="/register"
            className="text-blue-600 font-bold ml-2"
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  )
}