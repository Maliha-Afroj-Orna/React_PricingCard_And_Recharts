import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
    const {name, price, description, features} = pricing;
    return (
        <div className='flex flex-col border bg-amber-200 rounded-2xl p-6 mt-4 mb-4'>
            {/* card header */}
            <div>
                <h1 className='text-5xl'>{name}</h1>
                <h4 className='text-2xl my-2'>{price}</h4>
            </div>
            {/* card body */}
            <div className='bg-amber-400 rounded-2xl p-4 my-8 flex-1'>
                <p className='my-4'>{description}</p>
                {
                    features.map((feature, index) => <PricingFeature key={index} feature={feature}></PricingFeature>)
                }
            </div>
            {/* card footer */}
            <button className="btn rounded-2xl w-full bg-black text-white border-none hover:bg-[#000000c2]">Subscribe</button>
        </div>
    );
};

export default PricingCard;