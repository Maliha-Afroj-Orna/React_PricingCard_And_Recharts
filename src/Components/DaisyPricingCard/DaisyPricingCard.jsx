import React from "react";

const DaisyPricingCard = ({ pricing }) => {
  const { name, price, features, popular } = pricing;

  return (
    <div className="card bg-base-200 shadow-lg mt-2 mb-8 p-2">
      <div className="card-body">
        {popular && <span className="badge badge-xs badge-warning mt-2 font-semibold">Most Popular</span>}
        <div className="flex justify-between">
          <h2 className="text-3xl font-bold">{name}</h2>
          <span className="text-xl">{price}</span>
        </div>
        <ul className="mt-6 flex flex-col gap-2 text-xs">
          {features.map((feature, index) => (
            <li key={index}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4 me-2 inline-block text-success"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 pb-4">
        <button className="btn bg-amber-400 rounded-2xl hover:bg-amber-200 btn-block">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default DaisyPricingCard;
