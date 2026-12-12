'use client'
import { authClient } from '@/lib/auth-client';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import { Button, Checkbox, Description, FieldError, Form, Input, Label, TextField } from '@heroui/react';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';


const SingUpPage = () => {
  const [isShow, setIsShow] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data); // { email: "...", password: "..." }
    const { data: newData, error } = await authClient.signUp.email({
      ...data,
    });
    if (error) {
      alert(error.message)
    }
  };

  const signUp = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
    };

  return (
    <Form className="flex w-96 flex-col gap-4 bg-white shadow-2xl p-6 rounded-2xl my-[50%]" onSubmit={onSubmit} >
      <TextField
        isRequired
        name="name"
        type="name"
      >
        <Label>Name</Label>
        <Input placeholder="Enter your name" />
        <FieldError />
      </TextField>
      <TextField
        name="image"
        type="url"
      >
        <Label>Image Url</Label>
        <Input placeholder="Enter Image Url" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="email"
        type="email"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label>Email</Label>
        <Input placeholder="john@example.com" />
        <FieldError />
      </TextField>
      <TextField
        isRequired
        minLength={8}
        name="password"
        type={isShow ? "value" : "password"}
        validate={(value) => {
          if (value.length < 8) {
            return "Password must be at least 8 characters";
          }
          if (!/[A-Z]/.test(value)) {
            return "Password must contain at least one uppercase letter";
          }
          if (!/[0-9]/.test(value)) {
            return "Password must contain at least one number";
          }
          return null;
        }}
      >
        <Label>Password</Label>

        <div className="relative">
          <Input
            type={isShow ? "text" : "password"}
            placeholder="Enter your password"
            className="w-full pr-14"
          />
          <button
            type="button"
            onClick={() => setIsShow(!isShow)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
          >
            {isShow ? <Eye /> : <EyeSlash />}
          </button>
        </div>


        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField>
       {/* {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>} */}
      
                      <Button type="submit" className="w-full">Sign Up</Button>
      
                      <div className="flex items-center gap-3">
                          <div className="h-px flex-1 bg-gray-200" />
                          <span className="text-sm text-gray-500">or</span>
                          <div className="h-px flex-1 bg-gray-200" />
                      </div>
      
                      <Button
                          type="button"
                          variant="outline"
                          className="w-full"
                          onClick={signUp}
                      >
                          <FcGoogle />
                          Continue with Google
                      </Button>
    </Form>
  );



};

export default SingUpPage;