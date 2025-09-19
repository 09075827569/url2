import React from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';

const initialValues = {
  firstName: '',
  secName: '',
  email: '',
  password: '',
  confirmPassword: ''
};

const onSubmit = values => {
  console.log('Form data', values);
};

const validate = values => {
  const errors = {};

  if (!values.firstName) {
    errors.firstName = 'First name is required';
  }
  if (!values.secName) {
    errors.secName = 'Second name is required';
  }
  if (!values.email) {
    errors.email = 'Required';
  } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(values.email)) {
    errors.email = 'Invalid email format';
  }
  if (!values.password) {
    errors.password = 'Required';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  if (!values.confirmPassword ) {
    errors.confirmPassword = 'Required';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match';
  }


  return errors;
};

function Signin() {
  const formik = useFormik({
    initialValues,
    onSubmit,
    validate
  });

  return (
    <div className='flex justify-center align-center pt-[20px] bg-[#e4e0e0c0] h-[cover]'>
      <form onSubmit={formik.handleSubmit} className='bg-[#d3d3e6b9] w-[400px] p-[40px] rounded-[10px] shadow-2xl h-[650px]'>
        
        {/* First Name */}
        <label htmlFor="firstName">First Name</label><br />
        <input
          type="text"
          id="firstName"
          name="firstName"
          className='bg-[#3566bb50] w-[320px] h-[50px] rounded-[10px] mt-[20px] outline-none p-[10px] mb-[10px]'
          placeholder='First Name'
          value={formik.values.firstName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.firstName && formik.errors.firstName && <div className="text-red-500">{formik.errors.firstName}</div>}

        {/* Second Name */}
        <label htmlFor="secName">Second Name</label><br />
        <input
          type="text"
          id="secName"
          name="secName"
          placeholder='Input Second Name'
          className='bg-[#3566bb50] w-[320px] h-[50px] rounded-[10px] mt-[10px] outline-none p-[10px] mb-[10px]'
          value={formik.values.secName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.secName && formik.errors.secName && <div className="text-red-500">{formik.errors.secName}</div>}

        {/* Email */}
        <label htmlFor="email">Email</label><br />
        <input
          type="email"
          id="email"
          name="email"
          className='bg-[#3566bb50] w-[320px] h-[50px] rounded-[10px] mb-[10px] outline-none p-[10px] mt-[10px]'
          placeholder='Email'
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && <div className="text-red-500">{formik.errors.email}</div>}

        {/* Password */}
        <label htmlFor="password">Password</label><br />
        <input
          type="password"
          id="password"
          name="password"
          className='bg-[#3566bb50] w-[320px] h-[50px] rounded-[10px] mb-[10px] outline-none p-[10px] mt-[10px]'
          placeholder='Password'
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && <div className="text-red-500">{formik.errors.password}</div>}

        {/* Confirm Password */}
        <label htmlFor="confirmPassword">Confirm Password</label><br />
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          className='bg-[#3566bb50] w-[320px] h-[50px] rounded-[10px] mb-[10px] outline-none p-[10px] mt-[10px]'
          placeholder='Confirm Password'
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.confirmPassword && formik.errors.confirmPassword && <div className="text-red-500">{formik.errors.confirmPassword}</div>}

        {/* Buttons */}
        <div className='justify-between'>
          <button type="submit" className='mt-[10px] text-[25px] bg-[#3566bb50] w-[320px] rounded-[20px] h-[50px] cursor-pointer mb-[20px] active:bg-blue-600 active:text-blue-50'>Submit</button>
          <Link to={'/login'}><button type="button" className='cursor-pointer'>Login</button></Link>
        </div>
      </form>
    </div>
  );
}

export default Signin;
