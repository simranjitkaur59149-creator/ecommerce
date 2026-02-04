import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as yup from "yup"
import React, { useEffect } from 'react'
import loginstyle from "./login.module.css"
import { Link } from 'react-router-dom'
import axios from 'axios'

const schema = yup.object({
  username: yup.string().required("REQUIRED"),
  password: yup.string().required("REQUIRED")
})
export default function Login() {


  // const login=async(values)=>{

  //   await axios.post()
  //   const res=await axios.get('https://dummyjson.com/auth/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     username: values.username,
  //     password:values.password,
  //     expiresInMins: 30, // optional, defaults to 60
  //   }),
  //   credentials: 'include' // Include cookies (e.g., accessToken) in the request
  // })
  // result =await res.json()
  // console.log(result)

  // }

  const login = async (values) => {
    try {
      const res = await axios.post(
        "https://dummyjson.com/auth/login",
        {
          username: values.username,
          password: values.password,
          expiresInMins: 30,
        },
        {
          headers: { "Content-Type": "application/json" },
          // withCredentials: true, // include cookies
        }
      );

      console.log(res.data);
      return res.data;
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <>
      <div className={loginstyle.loginbox}>
        <h1 style={{ textAlign: "center", color: "rgb(6, 165, 228) " }}>Login</h1>

        <Formik initialValues={{ username: "", password: "" }}
          validationSchema={schema}
          onSubmit={login}
        >
          <Form>
            <label htmlFor="username">User Name: </label>
            <Field type="text" name="username" className={loginstyle.input} />
            <ErrorMessage name='username' component="span" className={loginstyle.error} />
            <label htmlFor="password">Password: </label>
            <Field type="password" name="password" className={loginstyle.input} />
            <ErrorMessage name='password' component="span" className={loginstyle.error} /><br /><br />
            <button type='submit'>Login</button><br /><br />

          </Form>

        </Formik>
        <p>If you are a new User <Link to="/signup">Sign Up</Link></p>
      </div>
    </>
  )
}
