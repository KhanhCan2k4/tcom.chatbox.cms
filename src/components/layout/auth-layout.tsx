import React from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      <h1 className="text-2xl font-bold p-3">ASK TCOM</h1>
      <div className="mx-auto flex flex-col justify-center items-center">
        {children}
        <div className="text-xs text-center text-gray-500 mt-6">
          <a href="#" className="hover:underline">
            Terms of Use
          </a>{" "}
          |{" "}
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
}
