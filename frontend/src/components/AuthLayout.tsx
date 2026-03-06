import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="flex w-[1100px] bg-white gap-8 rounded-2xl shadow-lg overflow-hidden">

        {/* LEFT PANEL */}
        <div className="w-1/2 bg-gradient-to-br from-red-100 to-white p-12 flex flex-col justify-center">

          <h1 className="text-3xl font-bold text-red-600 mb-4">
            tribera.AI <br />
            Candidate profile
          </h1>

          <p className="text-gray-700 text-lg">
            Human + AI orchestration for high-skill hiring
          </p>

        </div>

        {/* RIGHT PANEL */}
        <div className="w-1/2 p-12 flex flex-col justify-center">

          {children}

        </div>

      </div>

    </div>
  );
};

export default AuthLayout;