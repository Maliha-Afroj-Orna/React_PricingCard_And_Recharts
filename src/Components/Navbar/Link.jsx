import React from 'react';

const Link = ({route}) => {
    return (
        <li className='px-4 lg:mr-10 bg-amber-400 hover:bg-amber-200 py-2 border-b border-gray-200 md:rounded-2xl cursor-pointer'><a href={route.path}>{route.name}</a></li>
    );
};

export default Link;