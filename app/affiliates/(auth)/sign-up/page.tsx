import SignUpForm from "@/components/molecules/affiliate/forms/SignUpForm"

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";


const SignUp = () => <SignUpForm />;

export default SignUp;
