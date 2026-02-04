import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as yup from "yup"

import loginstyle from "./login.module.css"
import { Link } from 'react-router-dom'

const schema = yup.object({
  username: yup.string().required("REQUIRED"),

  password: yup
    .string()
    .required("REQUIRED")
    .matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Must include capital letter, number & special character"
    ),

  confirm_password: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")

    .required("Not matched"),
})
export default function Signup() {

  return (
    <>
    <div  className={loginstyle.loginbox}>
      <h1 style={{ textAlign: "center",  color: "rgb(6, 165, 228) "}}>Create an Account</h1>

      <Formik initialValues={{ username: "", password: "",confirm_password:'' }}
        validationSchema={schema}
        onSubmit={(values) => {
          return console.log(JSON.stringify(values, null, 2))
        }}
      >
        <Form>
          <label htmlFor="username">User Name: </label>
          <Field type="text" name="username" className={loginstyle.input}/>
          <ErrorMessage name='username' component="span" className={loginstyle.error}/>
          <label htmlFor="password">Password: </label>
          <Field type="password" name="password" className={loginstyle.input}/>
          <ErrorMessage name='password' component="span" className={loginstyle.error} />
          <label htmlFor="confirm_password">Confirm Password: </label>
          <Field type="password" name="confirm_password" className={loginstyle.input}/>
          <ErrorMessage name='confirm_password' component="span" className={loginstyle.error} /><br /><br />
          <button >Sign-up</button><br /><br />

        </Form>

      </Formik>
      <p>If you already have an account <Link to="/login">Login</Link></p>
</div>
    </>
  )
}
