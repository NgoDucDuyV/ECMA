import React from 'react'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom'   
import instanceAxios from './../config/axiosConfig'


const Login = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        // watch,
    } = useForm();

    const nav = useNavigate();

    const onSubmit =  async (value) => {
        // console.log(value);
        try {
            const data = await instanceAxios.post("/login", value);
            // localStorage.setItem('token', data.data.accessToken);
            localStorage.removeItem('token');
            console.log(data);
            nav('/admin');
            alert('đăngh nhập thành công');
        } catch (error) {
            console.log(error);
            alert(error.response.data);
        }
    }
    return (
        <div className='container'>
            <h2>Đăng nhập tài khoản </h2>
            <form onSubmit={ handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input  className="form-control" {...register("email", {
                        required: " KHông được để trống trường này",
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Email không đúng định dạng"
                        }
                    })} id="email" />
                    { errors.email && <p className='text-danger'>{errors.email.message}</p> }
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input className="form-control" {...register("password", {
                        required: " KHông được để trống trường này",
                        minLength: {
                            value: 6,
                            message: "Mật khẩu phải có ít nhất 6 ký tự"
                        }
                    })} id="password" />
                    { errors.password && <p className='text-danger'>{errors.password.message}</p> }
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </div>
    )
}

export default Login
