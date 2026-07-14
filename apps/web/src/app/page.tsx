import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 mb-2">
          Stack Plus Studio
        </h1>
        <p className="text-zinc-500">Core Engine V1.0 is running perfectly.</p>
      </div>

      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>
            Masukkan kredensial untuk mengakses dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input type="email" placeholder="Email address" />
          </div>
          <div className="space-y-2">
            <Input type="password" placeholder="Password" />
          </div>
          <Button className="w-full">Sign In</Button>
        </CardContent>
      </Card>
    </main>
  );
}