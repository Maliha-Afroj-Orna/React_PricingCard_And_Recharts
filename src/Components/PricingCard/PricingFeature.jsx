import React from 'react';
import { CircleCheckBig } from 'lucide-react';

const PricingFeature = ({feature}) => {
    return (
        <p className='flex gap-2 my-2'><CircleCheckBig /> {feature}</p>
    );
};

export default PricingFeature;