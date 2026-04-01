import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
    return (
        <div className="flex flex-col text-white items-center justify-center min-h-screen py-2">
            <SignIn path="/sign-in" routing="path" />
        </div>
    );
};
export default SignInPage;