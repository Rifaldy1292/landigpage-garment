import { useState } from "react";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { Mail, Lock } from "react-feather";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Login sukses bang 🔥");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-white px-4">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader className="px-6 pt-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Selamat Datang</h2>
          <p className="text-sm ml-5 text-gray-500">
            Silakan login untuk melanjutkan
          </p>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardBody className="space-y-4 px-6">
            <Input
              id="email"
              name="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              isRequired
              startContent={<Mail size={16} />}
            />
            <Input
              id="password"
              name="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              isRequired
              startContent={<Lock size={16} />}
            />
          </CardBody>

          <CardFooter className="flex flex-col space-y-3 px-6 pb-6">
            <Button type="submit" size="lg" fullWidth isLoading={loading}>
              Login
            </Button>
            <p className="text-sm text-center text-gray-400">
              Belum punya akun?{" "}
              <a
                href="/register"
                className="text-blue-600 hover:underline font-medium"
              >
                Daftar di sini
              </a>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
