import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const plans = [
  {
    name: "Basic",
    price: "Free",
    subtitle: "Free plan for all users",
    features: [
      "Unlimited URL Shortening",
      "Basic Link Analytics",
      "Customizable Short Links",
      "Standard Support",
      "Ad-supported",
      "advert in class"
     
    ],
  },
  {
    name: "Professional",
    price: "$15/month",
    subtitle: "Ideal for business creators",
    features: [
      "Enhanced Link Analytics",
      "Custom Branded Domains",
      "Advanced Link Customization",
      "Priority Support",
      "Ad-free Experience",
    ],
    highlight: true,
  },
  {
    name: "Teams",
    price: "$25/month",
    subtitle: "Share with up to 10 users",
    features: [
      "Team Collaboration",
      "User Roles and Permissions",
      "Enhanced Security",
      "API Access",
      "Dedicated Account Manager",
    ],
  },
];

export default function PricingPlans() {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-6 p-6">
      {plans.map((plan, index) => (
        <div
          key={index}
          className={`w-80 p-6 rounded-xl shadow-md border transition-transform transform hover:scale-105 
            ${plan.highlight ? "bg-[#0d1b2a] text-white" : "bg-white text-gray-800"} `}
        >
          <h3 className="text-xl font-semibold">{plan.name}</h3>
          <h2 className="text-2xl font-bold my-2">{plan.price}</h2>
          <p className="text-sm mb-4">{plan.subtitle}</p>

          <ul className="space-y-2 mb-6">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <FaCheckCircle
                  className={`${
                    plan.highlight ? "text-cyan-400" : "text-green-500"
                  }`}
                />
                {feature}
              </li>
            ))}
          </ul>

          <button
            className={`w-full py-2 rounded-lg font-semibold transition-colors 
              ${
                plan.highlight
                  ? "bg-cyan-400 text-black hover:bg-cyan-300"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
          >
            Select
          </button>
        </div>
      ))}
    </div>
  );
}
