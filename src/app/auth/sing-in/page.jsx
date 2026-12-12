'use client'
import { authClient } from '@/lib/auth-client';
import { Eye, EyeSlash, LogoGooglePlay } from '@gravity-ui/icons';
import { Button, Checkbox, Description, FieldError, Form, Input, Label, TextField } from '@heroui/react';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';


const SingInPage = () => {
    const [isShow, setIsShow] = useState(false)
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        console.log(data); // { email: "...", password: "..." }
        const { data: newData, error } = await authClient.signIn.email({
            ...data,
            callbackURL: '/' // An optional URL to redirect to after the user signs in. (optional)
        });
    };
    const signIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
    };
    return (<div className="flex min-h-screen items-center justify-center">
        <Form
            className="flex w-96 flex-col gap-4 rounded-2xl bg-white p-6 shadow-2xl"
            onSubmit={onSubmit}
        >
            <TextField isRequired name="email" validate={(value) =>
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                    ? null
                    : 'Please enter a valid email address'
            }>
                <Label>Email</Label>
                <Input type="email" placeholder="john@example.com" />
                <FieldError />
            </TextField>

            <TextField isRequired name="password">
                <Label>Password</Label>
                <div className="relative">
                    <Input
                        type={isShow ? 'text' : 'password'}
                        placeholder="Enter your password"
                        className="w-full pr-12"
                    />
                    <button
                        type="button"
                        onClick={() => setIsShow(!isShow)}
                        aria-label={isShow ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        {isShow ? <Eye /> : <EyeSlash />}
                    </button>
                </div>
                <FieldError />
            </TextField>

            {/* {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>} */}

            <Button type="submit" className="w-full">Sign In</Button>

            <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-sm text-gray-500">or</span>
                <div className="h-px flex-1 bg-gray-200" />
            </div>

            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={signIn}
            >
                <FcGoogle />
                Continue with Google
            </Button>
        </Form>
    </div>
    );
};

export default SingInPage;