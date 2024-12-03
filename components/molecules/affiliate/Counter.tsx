"use client";

import React, { useEffect, useState } from "react";
import CountUp from "react-countup";

interface CounterData {
    countNumber: string;
    countText: string;
}

const Counter = () => {
    const counters = [
        {
            countNumber: "24/7",
            countText: "Response Time",
        },
        {
            countNumber: "1200+",
            countText: "Target Partners",
        },
        {
            countNumber: "$10M",
            countText: "Target Distributions",
        },
        {
            countNumber: "100%",
            countText: "Satisfaction rate",
        },
    ];

    const [isVisible, setIsVisible] = useState<boolean[]>([false, false, false, false]);

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setIsVisible((prevState) => {
                    const newState = [...prevState];
                    newState[index] = true; 
                    return newState;
                });
            }
        });
    };

    useEffect(() => {
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.6,
        });

        const counterElements = document.querySelectorAll(".counter-element");
        counterElements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="pt-4 md:pt-16 pb-10 md:pb-20">
            <div className="container">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 m-auto sm:max-w-[820px] text-center sm:text-left">
                    {counters.map((counter: CounterData, index) => {
                        const numericValue = parseFloat(counter.countNumber.replace(/[^0-9.]/g, ""));
                        const isCurrency = counter.countNumber.includes("$");
                        const isMillion = counter.countNumber.includes("M");
                        const isPercentage = counter.countNumber.includes("%");

                        return (
                            <div
                                key={index}
                                className="flex flex-col space-y-2 counter-element"
                            >
                                <h1 className="font-bold text-3xl text-[#88AE32]">
                                    {index === 0 || !isVisible[index] ? (
                                        counter.countNumber
                                    ) : (
                                        <CountUp
                                            start={0}
                                            end={numericValue}
                                            duration={4.7}
                                            suffix={
                                                isCurrency
                                                    ? "M"
                                                    : isMillion
                                                    ? "M"
                                                    : isPercentage
                                                    ? "%"
                                                    : "+"
                                            }
                                            prefix={isCurrency ? "$" : ""}
                                        />
                                    )}
                                </h1>
                                <p className="font-[500] text-sm text-dark">{counter.countText}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Counter;