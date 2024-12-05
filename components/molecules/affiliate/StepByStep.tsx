import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { icons } from "@/public/assets/icons";

const StepByStep = () => {
    const {user, clock, calender, dollar} = icons;
    
    const steps = [
        {
            icon: user,
            step: "Sign Up",
            text: "Fill out our affiliate application form and get approved",
            bgColor: "#3D81C2",
            shadow: "0px 8px 24px rgba(61, 129, 194, 0.24)"
        },
        {
            icon: clock,
            step: "Promote",
            text: "Promote our services on your website, social media blog, or anywhere you care to",
            bgColor: "#0778FD",
            shadow: "0px 8px 24px rgba(166, 207, 74, 0.24)"
        },
        {
            icon: calender,
            step: "Connect",
            text: "Connect Clients with the Nuxelle team",
            bgColor: "#FF60A8",
            shadow: "0px 8px 24px rgba(255, 96, 168, 0.24)"
        },
        {
            icon: dollar,
            step: "Earn",
            text: "When someone makes a purchase through you  we  credit your account with a commission",
            bgColor: "#FB6238",
            shadow: "0px 8px 24px rgba(255, 96, 168, 0.24)"
        },
    ]
   
    return (
        <section className="w-full bg-custom-gradient pt-10 pb-12">
            <div className="container">
                <HeadingComponent
                    title="Step by Step"
                    subtitle="How It Works In A Nutshell"
                    textSize="text-3xl"
                />
                
                <div className="pt-14 px-2.5 relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, index) => (
                            <div key={index} className="bg-white rounded-[10px] flex flex-col px-4 py-5">
                                <div
                                    style={{ 
                                        backgroundColor: step.bgColor,
                                        boxShadow: step.shadow,
                                    }}
                                    className="flex justify-center items-center w-16 h-16 rounded-[14px] shadow-[0px_8px_24px_0px_#3D81C23D]">
                                    <span>{step.icon}</span>
                                </div>
                                <div className="mt-4">
                                    <h1 className="text-primary text-xl font-semibold mb-3">{step.step}</h1>
                                    <p className="text-[#667085] text-base font-normal">{step.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default StepByStep