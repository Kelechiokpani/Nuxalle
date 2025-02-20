import CompleteSignUpForm from "@/components/molecules/affiliate/forms/CompleteSignUpForm";
// import SuccessModal from "@/components/molecules/affiliate/forms/SuccessModal";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";


const CompleteSignUp = () => {
    return (
        <div className="w-full">
            <CompleteSignUpForm />
            {/* <SuccessModal /> */}
        </div>
    )  
}

export default CompleteSignUp;