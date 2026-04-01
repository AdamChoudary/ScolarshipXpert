import { SignUp } from "@clerk/nextjs";

const Signup = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <SignUp path="/sign-in" routing="path" />
        </div>
    );
};
export default Signup;