"use client";

import { useState } from "react";
import { authClient } from "@repo/auth/client";
import { Input } from "@repo/ui/ui/input";
import { Button } from "@repo/ui/ui/button";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function AuthSignupView() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const { error } = await authClient.signUp.email({
                email,
                password,
                name,
            });
            if (error) throw error;
            toast.success("Successfully signed up!");
            router.push("/login");
        } catch (error) {
            const err = error as { message?: string };
            toast.error(err.message || "An error occurred during sign up");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Create Account</CardTitle>
                <CardDescription>
                    Sign up for a new account
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <Input 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Password</label>
                        <Input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? "Signing Up..." : "Sign Up"}
                    </Button>
                    <div className="text-center mt-4">
                        <Link href="/login" className="text-sm text-primary hover:underline">
                            Already have an account? Sign in
                        </Link>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
