import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Link, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Alert Circle } from 'lucide-react';

const loginSchema = z.object({
    username: z.string().min(3, {
        message: 'Username must be at least 3 characters',
    }),
    password: z.string().min(6, {
        message: 'Password must be at least 6 characters',
    }),
});

export default function Login() {
    const { login, isLoading } = useAuth();
    const [, navigate] = useLocation();
    const [error, setError] = useState(null);

    const form = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: '',
            password: '',
        },
    });

    const onSubmit = async (values) => {
        setError(null);
        try {
            const success = await login(values.username, values.password);
            if (success) {
                navigate('/');
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-off-white p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <svg className="h-12 w-12 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 3H4C3.44772 3 3 3.44772 3 4V9C3 9.55228 3.44772 10 4 10H9C9.55228 10 10 9.55228 10 9V4C10 3.44772 9.55228 3 9 3Z" fill="currentColor" />
                            <path d="M9 14H4C3.44772 14 3 14.4477 3 15V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V15C10 14.4477 9.55228 14 9 14Z" fill="currentColor" />
                            <path d="M15 14H20C20.5523 14 21 14.4477 21 15V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V15C14 14.4477 14.4477 14 15 14Z" fill="currentColor" />
                            <path d="M19.0711 5.49999L20.4853 4.08578C20.8758 3.69525 20.8758 3.06209 20.4853 2.67157C20.0948 2.28104 19.4616 2.28104 19.0711 2.67157L17.6569 4.08578C17.2664 4.4763 17.2664 5.10947 17.6569 5.49999C18.0474 5.89052 18.6806 5.89052 19.0711 5.49999Z" fill="currentColor" />
                            <path d="M13.4142 7.75731L16.2426 4.92889C16.6332 4.53837 16.6332 3.9052 16.2426 3.51468C15.8521 3.12415 15.219 3.12415 14.8284 3.51468L12 6.34309C11.6095 6.73362 11.6095 7.36678 12 7.75731C12.3905 8.14783 13.0237 8.14783 13.4142 7.75731Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-dark">RemoteMatch</h1>
                    <p className="text-neutral mt-1">AI-Powered Smart Hiring Platform</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">Sign In</CardTitle>
                        <CardDescription>
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {error && (
                            <Alert variant="destructive" className="mb-4">
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="username"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Username</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your username"
                                                    {...field}
                                                    disabled={isLoading}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Password</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="password"
                                                    placeholder="Enter your password"
                                                    {...field}
                                                    disabled={isLoading}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-blue-700"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center justify-center">
                                            <div className="animate-spin mr-2 h-4 w-4 border-t-2 border-b-2 border-white rounded-full"></div>
                                            Signing In...
                                        </div>
                                    ) : 'Sign In'}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                    <CardFooter className="flex justify-center">
                        <p className="text-sm text-neutral">
                            Don't have an account?{' '}
                            <Link href="/register" className="text-primary hover:text-blue-700 font-medium">
                                Sign Up
                            </Link>
                        </p>
                    </CardFooter>
                </Card>

                <div className="mt-6 text-center">
                    <p className="text-xs text-neutral">
                        For demo, try: <span className="font-medium">alexjohnson</span> / <span className="font-medium">$2a$10$demopasswordhash</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
