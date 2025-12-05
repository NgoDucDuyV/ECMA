import React from 'react'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom'   
import  instanceAxios  from './../config/axiosConfig'



const Register = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm();

    const nav = useNavigate();

    const onSubmit =  async (value) => {
        // console.log(value);
        delete value.confirmPassword;

        try {
            const data = await instanceAxios.post("/register", value);
            console.log(data);
            alert('đăng ký thành công');
            nav('/login');
        } catch (error) {
            console.log(error);
            alert(error.response.data);
        }
    }
    return (
        <div className='container'>
            <h2>Đăng ký tài khoản </h2>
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
                <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">confirm Password</label>
                    <input className="form-control" {...register("confirmPassword", {
                        required: " KHông được để trống trường này",
                        validate: (value) => {
                            return value === watch('password') ? true : "Mật khẩu không khớp";
                        }
                    })} id="confirmPassword" />
                    { errors.confirmPassword && <p className='text-danger'>{errors.confirmPassword.message}</p> }
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </div>
    )
}

export default Register
